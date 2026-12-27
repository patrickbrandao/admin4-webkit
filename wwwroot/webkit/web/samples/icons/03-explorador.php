<?php
	// @title: Explorador de ícones
	// @description: Todos os ícones do SDK, com busca (português ou inglês), filtro por família, tamanho, cor e traço. Clique num ícone para copiar o nome, o código ou o SVG.
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _families = {};		// familias recebidas: fam => {label, vector, icons}
	var _terms = {};		// termos em portugues => palavras em ingles
	var _icons = [];		// lista completa: {fam, name, ref, url, body, words, text}
	var _found = [];		// resultado da busca atual
	var _drawn = 0;			// quantos de _found ja estao na grade
	var _page = 300;		// icones criados por vez, conforme a rolagem
	var _family = '';		// familia escolhida ('' = todas)
	var _selected = false;	// icone aberto no painel
	var _defaults = {size: 32, stroke: 2, color: '#222222', absolute: false, dark: false};
	var _look = stdlib.unlink(_defaults);

	function _el(_id){ return document.getElementById('icx_' + _id); }

	// minusculas e sem acento
	function _normalize(_str){
		return _str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
	}

	// ---------------------------------------------------------- lista

	function _load(_reply){
		_families = _reply.families;
		_terms = _reply.terms;
		for(var _fam in _families){
			// nomes alternativos aceitos pelo resolvedor: arquivo => [aliases]
			var _alias = {};
			var _map = stdlib_icon.alias[_fam] || {};
			for(var _a in _map){
				var _target = _map[_a];
				if(!_alias[_target]) _alias[_target] = [];
				_alias[_target].push(_a);
			}
			for(var _file in _families[_fam].icons){
				var _url = stdlib_icon.families[_fam].path + _file;
				var _name = _file.replace(/\.[a-z]+$/i, '');
				// a extensao so e' necessaria se o nome simples levar a outro arquivo
				var _ref = _fam + ':' + _name;
				if(stdlib.icon_url(_ref) != _url) _ref = _fam + ':' + _file;
				var _others = (_alias[_name] || []).concat(_alias[_file] || []);
				var _text = _normalize(_name + ' ' + _others.join(' '));
				var _tags = (_fam == 'lu' && _reply.tags[_name]) || '';
				_icons.push({
					tags: _tags, tagwords: _normalize(_tags).split(/[^a-z0-9]+/),
					fam: _fam, name: _name, ref: _ref, url: _url,
					body: _families[_fam].icons[_file],
					alias: _others, text: _text, words: _text.split(/[^a-z0-9]+/)
				});
			}
		}
		_draw_families();
		_search();
	}

	// ---------------------------------------------------------- busca

	// nota de um termo no icone: 0 = nao combina, maior = mais relevante
	function _score(_icon, _term, _english){
		var _name = _normalize(_icon.name);
		if(_name == _term) return 6;
		if(_icon.words.indexOf(_term) >= 0) return (_name.indexOf(_term) == 0 ? 5 : 4);
		// traducao: exige a palavra inteira, para "carro" (car) nao trazer "card"
		var _best = 0;
		for(var _i = 0; _i < _english.length; _i++){
			var _w = _english[_i];
			if(_icon.words.indexOf(_w) < 0) continue;
			_best = Math.max(_best, _name == _w ? 6 : (_name.indexOf(_w) == 0 ? 4 : 2));
		}
		if(_name.indexOf(_term) == 0) _best = Math.max(_best, 3);
		if(_best) return _best;
		if(_icon.text.indexOf(_term) >= 0) return 1;
		// tags (Lucide) por ultimo: palavra inteira ou, a partir de 3 letras, o inicio dela
		if(_icon.tagwords.indexOf(_term) >= 0) return 0.5;
		if(_term.length >= 3 && _icon.tagwords.some(function(_t){ return _t.indexOf(_term) == 0; })) return 0.25;
		return 0;
	}

	// traduzir um termo; a partir de 4 letras aceita a palavra incompleta
	function _translate(_term){
		var _list = [];
		for(var _pt in _terms){
			if(_pt == _term || (_term.length >= 4 && _pt.indexOf(_term) == 0)) _list = _list.concat(_terms[_pt].split(' '));
		}
		return _list;
	}

	function _search(){
		var _query = _normalize(_el('query').value).replace(/^\s+|\s+$/g, '');
		var _fam = _family;
		// "lu:save" busca so na familia indicada
		var _prefix = _query.match(/^([a-z]+):(.*)$/);
		if(_prefix && _families[_prefix[1]]){
			_fam = _prefix[1];
			_query = _prefix[2];
		}
		var _parts = _query.split(/[\s\-_]+/).filter(function(_p){ return _p != ''; });
		var _english = _parts.map(_translate);
		var _full = _parts.join('-');

		_found = [];
		for(var _i = 0; _i < _icons.length; _i++){
			var _icon = _icons[_i];
			if(_fam != '' && _icon.fam != _fam) continue;
			var _total = (_full != '' && _normalize(_icon.name).replace(/[\s_]+/g, '-') == _full ? 100 : 0);
			var _ok = true;
			for(var _p = 0; _p < _parts.length && _ok; _p++){
				var _s = _score(_icon, _parts[_p], _english[_p]);
				if(!_s) _ok = false;
				_total += _s;
			}
			if(_ok) _found.push({icon: _icon, score: _total, pos: _i});
		}
		_found.sort(function(_a, _b){ return (_b.score - _a.score) || (_a.pos - _b.pos); });

		_el('count').textContent = _found.length + (_found.length == 1 ? ' icone' : ' icones');
		_el('empty').hidden = (_found.length > 0);
		_el('grid').innerHTML = '';
		_el('scroll').scrollTop = 0;
		_drawn = 0;
		_draw_more();
	}

	// ---------------------------------------------------------- desenho

	// SVG completo com a personalizacao atual, para copiar ou baixar
	function _svg(_icon){
		var _stroke = (_look.absolute ? _look.stroke * 24 / _look.size : _look.stroke);
		return '<svg xmlns="http://www.w3.org/2000/svg" width="' + _look.size + '" height="' + _look.size + '"'
			+ ' viewBox="0 0 24 24" fill="none" stroke="' + (_look.color == _defaults.color ? 'currentColor' : _look.color) + '"'
			+ ' stroke-width="' + (+_stroke.toFixed(3)) + '" stroke-linecap="round" stroke-linejoin="round">' + _icon.body + '</svg>';
	}

	// imagem do icone; tamanho, cor e traco dos SVG vem das variaveis CSS de #icx_app
	function _picture(_icon){
		if(_icon.body != '') return '<svg viewBox="0 0 24 24" aria-hidden="true">' + _icon.body + '</svg>';
		return '<img src="' + encodeURI(_icon.url) + '" alt="" loading="lazy" />';
	}

	function _draw_more(){
		var _box = document.createDocumentFragment();
		var _end = Math.min(_found.length, _drawn + _page);
		for(; _drawn < _end; _drawn++){
			var _icon = _found[_drawn].icon;
			var _bt = document.createElement('button');
			_bt.type = 'button';
			_bt.className = 'icx-item';
			_bt.title = _icon.ref;
			_bt.setAttribute('aria-pressed', _icon === _selected ? 'true' : 'false');
			_bt.innerHTML = '<span class="icx-pic">' + _picture(_icon) + '</span><span class="icx-name"></span>';
			_bt.lastChild.textContent = _icon.name;
			_bt.icx_icon = _icon;
			_box.appendChild(_bt);
		}
		_el('grid').appendChild(_box);
	}

	// continuar a grade enquanto a rolagem estiver perto do fim
	function _fill(){
		var _sc = _el('scroll');
		while(_drawn < _found.length && _sc.scrollTop + _sc.clientHeight > _sc.scrollHeight - 600) _draw_more();
	}

	function _draw_families(){
		var _html = '<button type="button" data-fam="" aria-pressed="true">Todas <i>' + _icons.length + '</i></button>';
		for(var _fam in _families){
			_html += '<button type="button" data-fam="' + _fam + '" aria-pressed="false">' + _families[_fam].label
				+ ' <i>' + Object.keys(_families[_fam].icons).length + '</i></button>';
		}
		_el('families').innerHTML = _html;
	}

	// ---------------------------------------------------------- personalizacao

	function _apply(){
		var _st = _el('app').style;
		_st.setProperty('--icx-size', _look.size + 'px');
		_st.setProperty('--icx-stroke', _look.absolute ? _look.stroke * 24 / _look.size : _look.stroke);
		// cor padrao = cor do texto, que acompanha o fundo claro/escuro
		_st.setProperty('--icx-color', _look.color == _defaults.color ? 'currentColor' : _look.color);
		_el('app').classList.toggle('icx-dark', _look.dark);
		_el('size').value = _look.size;
		_el('stroke').value = _look.stroke;
		_el('color').value = _look.color;
		_el('absolute').checked = _look.absolute;
		_el('dark').checked = _look.dark;
		_el('size_txt').textContent = _look.size + 'px';
		_el('stroke_txt').textContent = _look.stroke + 'px';
		_fill();
	}

	function _read_look(){
		_look.size = parseInt(_el('size').value, 10);
		_look.stroke = parseFloat(_el('stroke').value);
		_look.color = _el('color').value;
		_look.absolute = _el('absolute').checked;
		_look.dark = _el('dark').checked;
		_apply();
	}

	// ---------------------------------------------------------- painel do icone

	function _mark(){
		var _list = _el('grid').children;
		for(var _i = 0; _i < _list.length; _i++){
			_list[_i].setAttribute('aria-pressed', _list[_i].icx_icon === _selected ? 'true' : 'false');
		}
	}

	function _open(_icon){
		_selected = _icon;
		_mark();
		_el('panel').hidden = !_icon;
		if(!_icon) return;
		_el('big').innerHTML = _picture(_icon);
		_el('title').textContent = _icon.name;
		_el('ref').textContent = _icon.ref;
		_el('url').textContent = _icon.url;
		_el('kind').textContent = _families[_icon.fam].label + (_icon.body != '' ? ', vetor (SVG)' : '');
		_el('alias_box').hidden = !_icon.alias.length;
		_el('alias').textContent = _icon.alias.join(', ');
		_el('tags_box').hidden = (_icon.tags == '');
		_el('tags').textContent = _icon.tags;
		_el('copy_svg').hidden = (_icon.body == '');
		// dimensao real das imagens
		var _img = _el('big').getElementsByTagName('img')[0];
		if(_img) _img.onload = function(){
			if(_selected === _icon) _el('kind').textContent = _families[_icon.fam].label + ', ' + _img.naturalWidth + ' x ' + _img.naturalHeight + ' px';
		};
	}

	function _copy(_text, _button){
		function _done(_ok){
			if(!_button.icx_label) _button.icx_label = _button.textContent;
			_button.textContent = (_ok ? 'Copiado' : 'Falha ao copiar');
			clearTimeout(_button.icx_timer);
			_button.icx_timer = setTimeout(function(){ _button.textContent = _button.icx_label; }, 1500);
		}
		// navigator.clipboard so existe em https ou localhost
		function _legacy(){
			var _ta = document.createElement('textarea');
			_ta.value = _text;
			_ta.style.cssText = 'position:fixed;top:0;opacity:0';
			document.body.appendChild(_ta);
			_ta.select();
			var _ok = false;
			try{ _ok = document.execCommand('copy'); }catch(_e){}
			document.body.removeChild(_ta);
			_button.focus();
			_done(_ok);
		}
		if(navigator.clipboard && navigator.clipboard.writeText){
			navigator.clipboard.writeText(_text).then(function(){ _done(true); }, _legacy);
		}else{
			_legacy();
		}
	}

	function _download(){
		var _a = document.createElement('a');
		var _is_svg = (_selected.body != '');
		_a.href = (_is_svg ? URL.createObjectURL(new Blob([_svg(_selected)], {type: 'image/svg+xml'})) : encodeURI(_selected.url));
		_a.download = _selected.url.split('/').pop();
		document.body.appendChild(_a);
		_a.click();
		document.body.removeChild(_a);
		if(_is_svg) setTimeout(function(){ URL.revokeObjectURL(_a.href); }, 1000);
	}

	// ---------------------------------------------------------- eventos

	var _wait = 0;
	_el('query').oninput = function(){
		clearTimeout(_wait);
		_wait = setTimeout(_search, 120);
	};
	_el('families').onclick = function(_ev){
		var _bt = _ev.target.closest('button');
		if(!_bt) return;
		_family = _bt.getAttribute('data-fam');
		for(var _i = 0; _i < this.children.length; _i++){
			this.children[_i].setAttribute('aria-pressed', this.children[_i] === _bt ? 'true' : 'false');
		}
		_search();
	};
	_el('grid').onclick = function(_ev){
		var _bt = _ev.target.closest('.icx-item');
		if(_bt) _open(_bt.icx_icon === _selected ? false : _bt.icx_icon);
	};
	_el('scroll').onscroll = _fill;
	window.addEventListener('resize', _fill);
	_el('look').oninput = _read_look;
	_el('reset').onclick = function(){
		_look = stdlib.unlink(_defaults);
		_apply();
	};
	_el('close').onclick = function(){ _open(false); };
	_el('copy_ref').onclick = function(){ _copy(_selected.ref, this); };
	_el('copy_code').onclick = function(){ _copy("stdlib.icon_class('" + _selected.ref + "')", this); };
	_el('copy_svg').onclick = function(){ _copy(_svg(_selected), this); };
	_el('download').onclick = _download;

	// "/" leva para a busca; Esc fecha o painel
	document.addEventListener('keydown', function(_ev){
		if(_ev.key == '/' && !/^(INPUT|TEXTAREA)$/.test(_ev.target.tagName)){
			_ev.preventDefault();
			_el('query').focus();
		}else if(_ev.key == 'Escape' && _selected){
			_open(false);
		}
	});

	_apply();

	uajax('icx_loader', {
		method: 'GET',
		datatype: 'json',
		url: '/web/samples/icons/json-icons.php',
		onreply: function(_nid, _json){ _load(_json); },
		onerror: function(){ _el('count').textContent = 'Nao foi possivel carregar a lista de icones. Recarregue a pagina.'; }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->
<style>
	.icx { display: flex; flex-direction: column; height: 100vh; min-height: 460px; background: #fff; color: #222; font-size: 13px; }
	.icx [hidden] { display: none !important; }
	.icx button, .icx input { font-family: inherit; font-size: 13px; }
	.icx button { cursor: pointer; }
	.icx button:focus-visible, .icx input:focus-visible { outline: 2px solid #1a5fb4; outline-offset: 1px; }

	.icx-bar { flex: 0 0 auto; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; padding: 10px 20px; border-bottom: 1px solid #e4e7ec; }
	.icx-bar label, .icx-bar output { font-family: inherit; font-size: 13px; }
	.icx-bar label { display: flex; align-items: center; gap: 6px; white-space: nowrap; }
	.icx-bar output { min-width: 40px; color: #666; font-variant-numeric: tabular-nums; }
	.icx-bar input[type=range] { width: 110px; }
	.icx-bar input[type=color] { width: 32px; height: 24px; padding: 1px; border: 1px solid #c9ced6; border-radius: 4px; background: #fff; }
	.icx-look { flex: 0 1 auto; min-width: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; }
	.icx-query { flex: 1 1 240px; min-width: 0; height: 34px; padding: 0 12px; border: 1px solid #c9ced6; border-radius: 5px; box-sizing: border-box; }
	.icx-families { display: flex; flex-wrap: wrap; gap: 6px; }
	.icx-families button, .icx-reset, .icx-actions button { height: 28px; padding: 0 10px; border: 1px solid #c9ced6; border-radius: 5px; background: #fff; color: #333; }
	.icx-families button:hover, .icx-reset:hover, .icx-actions button:hover { border-color: #1a5fb4; color: #1a5fb4; }
	.icx-families i { font-style: normal; color: #767676; }
	.icx-families button[aria-pressed=true] { background: #1a5fb4; border-color: #1a5fb4; color: #fff; }
	.icx-families button[aria-pressed=true] i { color: #dbe7f6; }
	.icx-count { margin-left: auto; color: #666; }

	.icx-body { flex: 1 1 auto; min-height: 0; display: flex; }
	.icx-scroll { flex: 1 1 auto; min-width: 0; overflow-y: auto; padding: 14px 20px; }
	.icx-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(max(92px, calc(var(--icx-size) + 20px)), 1fr)); gap: 6px; }
	.icx-item { min-width: 0; padding: 12px 6px 8px 6px; border: 1px solid transparent; border-radius: 6px; background: none; color: inherit; }
	.icx-item:hover { background: #f1f4f9; }
	.icx-item[aria-pressed=true] { border-color: #1a5fb4; background: #e8f0fb; }
	.icx-pic { display: flex; align-items: center; justify-content: center; height: var(--icx-size); }
	.icx-pic svg, .icx-big svg { fill: none; stroke: var(--icx-color); stroke-width: var(--icx-stroke); stroke-linecap: round; stroke-linejoin: round; }
	.icx-pic svg { width: var(--icx-size); height: var(--icx-size); }
	.icx-pic img { max-width: var(--icx-size); max-height: var(--icx-size); }
	.icx-name { display: block; margin-top: 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; opacity: 0.75; }
	.icx-empty { padding: 40px 0; text-align: center; }

	.icx-panel { flex: 0 0 250px; box-sizing: border-box; overflow-y: auto; padding: 14px 16px; border-left: 1px solid #e4e7ec; }
	.icx-panel h2 { margin: 12px 0 2px 0; font-size: 16px; overflow-wrap: anywhere; color: inherit; }
	.icx-panel dl { margin: 10px 0; }
	.icx-panel dt { margin-top: 8px; font-size: 11px; opacity: 0.75; }
	.icx-panel dd { margin: 0; overflow-wrap: anywhere; }
	.icx-big { display: flex; align-items: center; justify-content: center; height: 150px; border: 1px solid #e4e7ec; border-radius: 6px; }
	.icx-big svg { width: 110px; height: 110px; }
	.icx-big img { max-width: 128px; max-height: 128px; }
	.icx-actions { display: flex; flex-direction: column; gap: 6px; }

	.icx-dark .icx-body { background: #1d2430; color: #eef1f6; }
	.icx-dark .icx-item:hover { background: #2a3342; }
	.icx-dark .icx-item[aria-pressed=true] { background: #24406a; border-color: #6ea4ea; }
	.icx-dark .icx-panel, .icx-dark .icx-big { border-color: #3a4557; }

	@media (max-width: 640px) {
		.icx-body { flex-direction: column; }
		.icx-panel { flex: 0 0 50%; border-left: 0; border-top: 1px solid #e4e7ec; }
		.icx-count { margin-left: 0; }
	}
</style>
<div id="icx_app" class="icx">
	<div class="icx-bar">
		<input id="icx_query" class="icx-query" type="search" autocomplete="off" spellcheck="false" aria-label="Buscar icones" placeholder="Buscar: salvar, arrow left, lu:user ( / )" />
		<div id="icx_families" class="icx-families" role="group" aria-label="Familia"></div>
	</div>
	<div class="icx-bar">
		<form id="icx_look" class="icx-look" onsubmit="return false">
			<label>Tamanho <input id="icx_size" type="range" min="16" max="96" step="4" /> <output id="icx_size_txt"></output></label>
			<label title="Somente Lucide">Traco <input id="icx_stroke" type="range" min="0.5" max="3" step="0.25" /> <output id="icx_stroke_txt"></output></label>
			<label title="Mantem a espessura do traco em pixels, qualquer que seja o tamanho (somente Lucide)"><input id="icx_absolute" type="checkbox" /> Traco fixo</label>
			<label title="Somente Lucide">Cor <input id="icx_color" type="color" /></label>
			<label><input id="icx_dark" type="checkbox" /> Fundo escuro</label>
			<button id="icx_reset" class="icx-reset" type="button">Restaurar</button>
		</form>
		<span id="icx_count" class="icx-count" role="status">Carregando...</span>
	</div>
	<div class="icx-body">
		<div id="icx_scroll" class="icx-scroll">
			<div id="icx_grid" class="icx-grid"></div>
			<div id="icx_empty" class="icx-empty" hidden>Nenhum icone encontrado. Tente outra palavra ou a familia "Todas".</div>
		</div>
		<div id="icx_panel" class="icx-panel" hidden>
			<div id="icx_big" class="icx-big"></div>
			<h2 id="icx_title"></h2>
			<span id="icx_kind"></span>
			<dl>
				<dt>Nome no SDK</dt><dd><code id="icx_ref"></code></dd>
				<dt>Arquivo</dt><dd><code id="icx_url"></code></dd>
				<div id="icx_alias_box"><dt>Outros nomes aceitos</dt><dd id="icx_alias"></dd></div>
				<div id="icx_tags_box"><dt>Tags</dt><dd id="icx_tags"></dd></div>
			</dl>
			<div class="icx-actions">
				<button id="icx_copy_ref" type="button">Copiar nome</button>
				<button id="icx_copy_code" type="button">Copiar codigo</button>
				<button id="icx_copy_svg" type="button">Copiar SVG</button>
				<button id="icx_download" type="button">Baixar arquivo</button>
				<button id="icx_close" type="button">Fechar</button>
			</div>
		</div>
	</div>
</div>
<!-- //@html-end -->
