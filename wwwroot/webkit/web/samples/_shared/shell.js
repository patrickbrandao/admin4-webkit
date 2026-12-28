// Moldura da demonstracao: menu, cabecalho, guias Exemplo/Codigo e janela de debug


	// preenchidas pelo index.php
	sdk_catalog = { groups: [], widgets: {} };	// componentes e exemplos, ver samples_catalog()
	sdk_current = { page: 'home', ex: '', view: 'demo' };	// o que esta na tela

	var _sdk_width_key = 'admin4_webkit_sidebar_width';	// largura do menu escolhida pelo usuario
	var _sdk_debug_key = 'admin4_webkit_debug_closed';	// exemplo em que o usuario fechou a janela de debug

	function sdk_dom(_id){
		return document.getElementById(_id);
	}

	function sdk_startup(){
		sdk_icons(document);
		sdk_nav_build();
		sdk_search_init();
		sdk_resizer_init();
		sdk_header_init();
		sdk_code_init();
		sdk_debug_init();
		sdk_refresh();
		sdk_frame_load();

		// links da moldura (marca e componente no cabecalho)
		document.addEventListener('click', function(_ev){
			var _link = _ev.target.closest('a[data-page]');
			if(!_link || _ev.ctrlKey || _ev.metaKey || _ev.shiftKey || _ev.button) return;
			_ev.preventDefault();
			sdk_open(_link.getAttribute('data-page'), _link.getAttribute('data-ex'));
		});

		// botoes Voltar/Avancar do navegador
		window.history.replaceState(sdk_current, '');
		window.addEventListener('popstate', function(_ev){
			var _state = _ev.state || {page: 'home', ex: '', view: 'demo'};
			if(_state.page==sdk_current.page && _state.ex==sdk_current.ex) sdk_view(_state.view, false);
			else sdk_open(_state.page, _state.ex, _state.view, false);
		});
	}

	// <span class="sdk-icon" data-icon="nome">: icone Lucide na cor do texto
	function sdk_icons(_root){
		var _list = _root.querySelectorAll('.sdk-icon[data-icon]');
		for(var _i=0; _i<_list.length; _i++)
			_list[_i].className = 'sdk-icon ' + stdlib.icon_class(_list[_i].getAttribute('data-icon'), 'lu', true);
	}


// ------------------------------------------------------------------ navegacao

	function sdk_url(_page, _ex, _params){
		var _list = _params || [];
		if(_page && _page!='home') _list.push('page=' + encodeURIComponent(_page));
		if(_ex) _list.push('ex=' + encodeURIComponent(_ex));
		return '/' + (_list.length ? '?' + _list.join('&') : '');
	}

	// Endereco da barra do navegador para o que esta na tela
	function sdk_current_url(){
		var _url = sdk_url(sdk_current.page, sdk_current.ex);
		return _url + (sdk_current.view=='code' ? '&view=code' : '');
	}

	// Dados do exemplo na tela ({widget, index, example}), ou false nas paginas de indice
	function sdk_example(){
		var _widget = sdk_catalog.widgets[sdk_current.page];
		if(!_widget) return false;
		for(var _i=0; _i<_widget.examples.length; _i++)
			if(_widget.examples[_i].slug==sdk_current.ex)
				return {widget: _widget, index: _i, example: _widget.examples[_i]};
		return false;
	}

	// Abrir pagina: componente + exemplo. _view: 'demo' ou 'code' (padrao: manter a guia atual)
	function sdk_open(_page, _ex, _view, _push_history){
		sdk_current = {page: _page || 'home', ex: _ex || '', view: _view || sdk_current.view};
		if(!sdk_example()) sdk_current.view = 'demo';

		if(_push_history!==false) window.history.pushState(sdk_current, '', sdk_current_url());

		sdk_menu(false);
		sdk_refresh();
		sdk_frame_load();
	}

	// Carregar no iframe a pagina de sdk_current
	function sdk_frame_load(){
		sdk_loading(true);
		sdk_run_clear_error();
		var _params = ['embed=1'];
		if(sdk_run_code(sdk_current.page, sdk_current.ex)) _params.push('run=1');
		// replace: a navegacao do iframe nao cria uma segunda entrada no historico
		sdk_dom('sdk_frame').contentWindow.location.replace(sdk_url(sdk_current.page, sdk_current.ex, _params));
	}

	// Pagina do iframe pronta (page.js), antes de o exemplo iniciar
	function sdk_frame_ready(_page, _ex, _title){
		document.title = _title;
		sdk_loading(false);
		// o iframe mudou de pagina por conta propria
		if(_page!=sdk_current.page || _ex!=sdk_current.ex){
			sdk_current = {page: _page, ex: _ex, view: 'demo'};
			window.history.replaceState(sdk_current, '', sdk_current_url());
			sdk_refresh();
		}
	}

	function sdk_loading(_is_loading){
		sdk_dom('sdk_main').classList.toggle('is-loading', _is_loading);
	}

	// Atualizar moldura conforme sdk_current
	function sdk_refresh(){
		sdk_header_refresh();
		sdk_nav_refresh();
		sdk_debug_page();
		sdk_view(sdk_current.view, false);
	}


// ------------------------------------------------------------------ cabecalho

	function sdk_header_init(){
		sdk_dom('sdk_tab_demo').onclick = function(){ sdk_view('demo'); };
		sdk_dom('sdk_tab_code').onclick = function(){ sdk_view('code'); };
		sdk_dom('sdk_prev').onclick = function(){ sdk_step(-1); };
		sdk_dom('sdk_next').onclick = function(){ sdk_step(1); };
		sdk_dom('sdk_menu_button').onclick = function(){ sdk_menu(true); };
		sdk_dom('sdk_backdrop').onclick = function(){ sdk_menu(false); };

		// setas trocam de guia, como em qualquer conjunto de guias
		sdk_dom('sdk_tabs').onkeydown = function(_ev){
			if(_ev.key!='ArrowLeft' && _ev.key!='ArrowRight') return;
			var _view = (sdk_current.view=='code' ? 'demo' : 'code');
			sdk_view(_view);
			sdk_dom('sdk_tab_' + _view).focus();
		};
	}

	function sdk_header_refresh(){
		var _found = sdk_example();
		var _widget = sdk_catalog.widgets[sdk_current.page];
		var _crumb = sdk_dom('sdk_crumb');

		sdk_dom('sdk_title').textContent = (_found ? _found.example.title : (_widget ? _widget.label : 'Componentes'));
		_crumb.hidden = !_found;
		sdk_dom('sdk_tabs').hidden = !_found;
		sdk_dom('sdk_tools').hidden = !_found;
		sdk_dom('sdk_description').hidden = !(_found && _found.example.description);
		if(!_found) return;

		_crumb.textContent = _found.widget.label;
		_crumb.href = sdk_url(sdk_current.page, '');
		_crumb.setAttribute('data-page', sdk_current.page);
		_crumb.setAttribute('data-ex', '');
		sdk_dom('sdk_description').textContent = _found.example.description;
		sdk_dom('sdk_position').textContent = (_found.index + 1) + ' de ' + _found.widget.examples.length;
		sdk_dom('sdk_alone').href = sdk_url(sdk_current.page, sdk_current.ex, ['embed=1']);
		sdk_step_button('sdk_prev', 'Anterior', _found.widget.examples[_found.index - 1]);
		sdk_step_button('sdk_next', 'Próximo', _found.widget.examples[_found.index + 1]);
	}

	function sdk_step_button(_id, _label, _example){
		var _button = sdk_dom(_id);
		_button.disabled = !_example;
		_button.title = (_example ? _label + ': ' + _example.title : '');
	}

	// Exemplo anterior (-1) ou seguinte (1) do mesmo componente
	function sdk_step(_offset){
		var _found = sdk_example();
		var _target = (_found ? _found.widget.examples[_found.index + _offset] : false);
		if(_target) sdk_open(sdk_current.page, _target.slug);
	}

	// Menu lateral em telas pequenas
	function sdk_menu(_is_open){
		document.body.classList.toggle('sdk-menu-open', _is_open);
	}


// ------------------------------------------------------------------ guias Exemplo / Codigo

	function sdk_view(_view, _update_url){
		var _is_code = (_view=='code');
		var _panel = sdk_dom('sdk_code');
		sdk_current.view = (_is_code ? 'code' : 'demo');
		sdk_tab('sdk_tab_demo', !_is_code);
		sdk_tab('sdk_tab_code', _is_code);
		_panel.hidden = !_is_code;
		sdk_dom('sdk_frame').inert = _is_code;
		if(_is_code) sdk_code_load(_panel);
		sdk_run_refresh();
		if(_update_url!==false) window.history.replaceState(sdk_current, '', sdk_current_url());
	}

	function sdk_tab(_id, _is_selected){
		sdk_dom(_id).setAttribute('aria-selected', _is_selected ? 'true' : 'false');
		sdk_dom(_id).tabIndex = (_is_selected ? 0 : -1);
	}

	// Buscar o codigo so quando a guia e' aberta
	function sdk_code_load(_panel){
		var _key = sdk_current.page + '/' + sdk_current.ex;
		if(_panel.getAttribute('data-key')==_key) return;
		_panel.setAttribute('data-key', _key);
		_panel.innerHTML = '<p class="code-wait">Carregando...</p>';
		_panel.scrollTop = 0;

		fetch(sdk_url(sdk_current.page, sdk_current.ex, ['part=code'])).then(function(_reply){
			if(!_reply.ok) throw new Error('HTTP ' + _reply.status);
			return _reply.text();
		}).then(function(_html){
			// outra pagina foi aberta enquanto esta carregava
			if(_panel.getAttribute('data-key')!=_key) return;
			_panel.innerHTML = _html;
			sdk_icons(_panel);
			sdk_code_start(_key);
		}).catch(function(){
			if(_panel.getAttribute('data-key')!=_key) return;
			_panel.removeAttribute('data-key');
			_panel.innerHTML = '<p class="code-wait">Não foi possível carregar o código. Abra a guia novamente para tentar de novo.</p>';
		});
	}

	// Copiar texto e confirmar no proprio botao
	function sdk_copy(_text, _button){
		var _label = _button.querySelector('.code-label') || _button;
		var _done = function(_ok){
			_label.textContent = (_ok ? 'Copiado' : 'Falhou');
			window.setTimeout(function(){ _label.textContent = 'Copiar'; }, 1500);
		};
		// navigator.clipboard so existe em https ou localhost
		if(navigator.clipboard){
			navigator.clipboard.writeText(_text).then(function(){ _done(true); }, function(){ _done(sdk_copy_legacy(_text)); });
			return;
		}
		_done(sdk_copy_legacy(_text));
	}

	function sdk_copy_legacy(_text){
		var _area = document.createElement('textarea');
		_area.value = _text;
		_area.style.cssText = 'position:fixed;opacity:0;';
		document.body.appendChild(_area);
		_area.select();
		var _ok = false;
		try{ _ok = document.execCommand('copy'); }catch(_e){}
		document.body.removeChild(_area);
		return _ok;
	}


// ------------------------------------------------------------------ editor de codigo e botao Rodar
//
// Cada editor e' um <textarea> transparente sobre um <pre> pintado pelo Prism (ver
// samples_code_editor() em _lib.php). O codigo original fica em textarea.defaultValue.
// As alteracoes vivem so na memoria desta pagina: nao vao para o servidor nem para a URL,
// de onde um link de terceiro poderia rodar codigo no navegador de outra pessoa

	var _sdk_code_edits = {};	// 'pagina/exemplo' => {js, html}: textos alterados nos editores
	var _sdk_code_runs = {};	// 'pagina/exemplo' => {js, html}: textos que o exemplo esta rodando
	var _sdk_run_failure = false;	// primeiro erro do codigo em execucao: {message, line}

	function sdk_code_key(){
		return sdk_current.page + '/' + sdk_current.ex;
	}

	function sdk_code_init(){
		var _panel = sdk_dom('sdk_code');
		_panel.addEventListener('click', function(_ev){
			var _button = _ev.target.closest('.code-button');
			if(!_button) return;
			var _area = _button.closest('.code-section').querySelector('textarea');
			if(_button.classList.contains('code-copy')) sdk_copy(_area.value, _button);
			if(_button.classList.contains('code-run')) sdk_code_run();
			if(_button.classList.contains('code-reset')){
				_area.select();
				sdk_code_insert(_area, _area.defaultValue);
				_area.setSelectionRange(0, 0);
			}
		});
		_panel.addEventListener('input', function(_ev){
			sdk_code_paint(_ev.target.closest('.code-section'));
			sdk_code_save();
		});
		_panel.addEventListener('keydown', function(_ev){
			if(_ev.target.tagName=='TEXTAREA') sdk_code_keydown(_ev, _ev.target);
		});
		sdk_dom('sdk_run_edit').onclick = function(){
			var _line = (_sdk_run_failure ? _sdk_run_failure.line : 0);
			sdk_view('code');
			if(_line) sdk_code_goto(_line);
		};
		sdk_dom('sdk_run_reset').onclick = function(){
			var _key = sdk_code_key();
			delete _sdk_code_edits[_key];
			delete _sdk_code_runs[_key];
			if(_panel.getAttribute('data-key')==_key) sdk_code_start(_key);
			sdk_debug_clear();
			sdk_frame_load();
		};
	}

	function sdk_code_sections(){
		return Array.from(sdk_dom('sdk_code').querySelectorAll('.code-section'));
	}

	// Preencher os editores recem carregados: alteracoes ja feitas neste exemplo ou o original
	function sdk_code_start(_key){
		var _edit = _sdk_code_edits[_key];
		sdk_code_sections().forEach(function(_section){
			var _area = _section.querySelector('textarea');
			_area.value = (_edit ? _edit[_section.getAttribute('data-part')] : _area.defaultValue);
			sdk_code_paint(_section);
		});
	}

	// Pintar o texto, numerar as linhas e mostrar Restaurar quando ha o que desfazer
	function sdk_code_paint(_section){
		var _area = _section.querySelector('textarea');
		var _lang = _section.getAttribute('data-lang');
		var _lines = _section.querySelector('.code-lines');
		var _count = _area.value.split('\n').length;
		// a quebra no fim reserva a altura da ultima linha quando ela esta vazia
		_section.querySelector('code').innerHTML = Prism.highlight(_area.value, Prism.languages[_lang], _lang) + '\n';
		if(_lines.childNodes.length!=_count){
			_lines.textContent = '';
			for(var _i=1; _i<=_count; _i++) _lines.appendChild(document.createElement('span')).textContent = _i;
		}
		sdk_code_mark(0, _section);
		_section.querySelector('.code-reset').hidden = (_area.value==_area.defaultValue);
	}

	// Textos dos editores ({js, html}), ou false se estao iguais ao original
	function sdk_code_values(){
		var _values = {};
		var _is_changed = false;
		sdk_code_sections().forEach(function(_section){
			var _area = _section.querySelector('textarea');
			_values[_section.getAttribute('data-part')] = _area.value;
			if(_area.value!=_area.defaultValue) _is_changed = true;
		});
		return (_is_changed ? _values : false);
	}

	function sdk_code_save(){
		var _values = sdk_code_values();
		if(_values) _sdk_code_edits[sdk_code_key()] = _values;
		else delete _sdk_code_edits[sdk_code_key()];
	}

	// Rodar o exemplo com o texto dos editores e mostrar o resultado
	function sdk_code_run(){
		var _values = sdk_code_values();
		if(_values) _sdk_code_runs[sdk_code_key()] = _values;
		else delete _sdk_code_runs[sdk_code_key()];
		sdk_debug_clear();
		sdk_view('demo');
		sdk_frame_load();
		// o painel do editor some: o foco iria para o inicio da pagina
		sdk_dom('sdk_tab_demo').focus();
	}

	function sdk_code_keydown(_ev, _area){
		if(_ev.key=='Enter' && (_ev.ctrlKey || _ev.metaKey)){
			_ev.preventDefault();
			sdk_code_run();
			return;
		}
		if(_ev.isComposing || _ev.ctrlKey || _ev.metaKey || _ev.altKey) return;

		// Tab recua o texto; depois de Esc, volta a trocar o foco (quem usa so o teclado precisa sair)
		if(_ev.key=='Escape'){ _area.setAttribute('data-leave', '1'); return; }
		if(_ev.key=='Shift') return;
		var _is_leaving = _area.hasAttribute('data-leave');
		_area.removeAttribute('data-leave');
		if(_ev.key=='Tab' && !_is_leaving){
			_ev.preventDefault();
			sdk_code_indent(_area, _ev.shiftKey);
		}
		// linha nova com o recuo da atual
		if(_ev.key=='Enter'){
			var _start = _area.value.lastIndexOf('\n', _area.selectionStart - 1) + 1;
			var _spaces = /^[\t ]*/.exec(_area.value.slice(_start, _area.selectionStart))[0];
			if(!_spaces) return;
			_ev.preventDefault();
			sdk_code_insert(_area, '\n' + _spaces);
		}
	}

	// Recuar as linhas selecionadas ou, com _is_back, diminuir o recuo delas
	function sdk_code_indent(_area, _is_back){
		var _start = _area.selectionStart;
		var _end = _area.selectionEnd;
		var _text = _area.value;
		if(!_is_back && _text.slice(_start, _end).indexOf('\n') < 0){
			sdk_code_insert(_area, '\t');
			return;
		}
		var _first = _text.lastIndexOf('\n', _start - 1) + 1;
		// selecao que termina no comeco de uma linha nao inclui essa linha
		var _last = (_end > _start && _text.charAt(_end - 1)=='\n' ? _end - 1 : _end);
		_last = _text.indexOf('\n', _last);
		if(_last < 0) _last = _text.length;
		var _old = _text.slice(_first, _last);
		var _new = (_is_back ? _old.replace(/^(\t| {1,4})/gm, '') : _old.replace(/^(?=.)/gm, '\t'));
		if(_new==_old) return;
		_area.setSelectionRange(_first, _last);
		sdk_code_insert(_area, _new);
		if(_start==_end) _area.setSelectionRange(Math.max(_first, _start - 1), Math.max(_first, _start - 1));
		else _area.setSelectionRange(_first, _first + _new.length);
	}

	// Trocar a selecao por um texto. execCommand mantem o desfazer do navegador
	function sdk_code_insert(_area, _text){
		_area.focus();
		var _ok = false;
		try{ _ok = (_text=='' ? document.execCommand('delete') : document.execCommand('insertText', false, _text)); }catch(_e){}
		if(_ok) return;
		_area.setRangeText(_text, _area.selectionStart, _area.selectionEnd, 'end');
		_area.dispatchEvent(new Event('input', {bubbles: true}));
	}

	// Destacar o numero de uma linha (0 = nenhuma)
	function sdk_code_mark(_line, _section){
		var _old = _section.querySelector('.code-lines .is-error');
		if(_old) _old.classList.remove('is-error');
		var _row = _section.querySelector('.code-lines').childNodes[_line - 1];
		if(_row) _row.classList.add('is-error');
		return _row;
	}

	// Levar o cursor a uma linha do JavaScript
	function sdk_code_goto(_line){
		var _section = sdk_dom('sdk_code').querySelector('.code-section[data-part="js"]');
		if(!_section) return;
		var _area = _section.querySelector('textarea');
		var _position = _area.value.split('\n').slice(0, _line - 1).join('\n').length + (_line > 1 ? 1 : 0);
		_area.focus({preventScroll: true});
		_area.setSelectionRange(_position, _position);
		var _row = sdk_code_mark(_line, _section);
		if(_row) _row.scrollIntoView({block: 'center'});
	}

	// Codigo alterado que o exemplo deve rodar, pedido por page.js, ou false
	function sdk_run_code(_page, _ex){
		return _sdk_code_runs[_page + '/' + _ex] || false;
	}

	// Erro do codigo alterado, vindo de page.js. Fica o primeiro: os outros costumam ser consequencia
	function sdk_run_error(_page, _ex, _message, _line){
		if(_sdk_run_failure || _page + '/' + _ex!=sdk_code_key()) return;
		_sdk_run_failure = {message: _message, line: _line};
		sdk_run_refresh();
	}

	function sdk_run_clear_error(){
		_sdk_run_failure = false;
		sdk_run_refresh();
	}

	// Faixa sobre o exemplo: avisa que o codigo foi alterado ou qual foi o erro
	function sdk_run_refresh(){
		var _bar = sdk_dom('sdk_run');
		_bar.hidden = !sdk_run_code(sdk_current.page, sdk_current.ex);
		_bar.classList.toggle('is-error', !!_sdk_run_failure);
		sdk_dom('sdk_run_edit').hidden = (sdk_current.view=='code' && !(_sdk_run_failure && _sdk_run_failure.line));
		sdk_dom('sdk_run_edit').textContent = (_sdk_run_failure && _sdk_run_failure.line ? 'Ver a linha' : 'Editar');
		sdk_dom('sdk_run_text').textContent = (!_sdk_run_failure ? 'Rodando o código alterado por você.'
			: 'Erro' + (_sdk_run_failure.line ? ' na linha ' + _sdk_run_failure.line + ' do JavaScript' : '') + ': ' + _sdk_run_failure.message);
	}


// ------------------------------------------------------------------ menu lateral: um jtree por grupo

	function sdk_nav_build(){
		for(var _i=0; _i<sdk_catalog.groups.length; _i++){
			var _group = sdk_catalog.groups[_i];
			var _div = document.createElement('div');
			_div.id = 'sdk_nav_' + _group.id;
			sdk_dom('sdk_nav').appendChild(_div);

			jtree(_div.id, {
				title: _group.label,
				icon_prefix: 'lu',
				icon_size: 16,
				row_height: 30,
				font_size: 13,
				use_lines: false,
				menu: sdk_nav_menu(_group),
				onclick: function(_nid, _id, _item){ sdk_open(_item.page, _item.ex); },
				// o nome do componente abre o indice dele; a seta so abre e fecha a pasta
				onfolderclick: function(_nid, _id, _item){
					sdk_open(_item.page, '');
					return false;
				}
			});
		}
	}

	function sdk_nav_menu(_group){
		var _menu = {};
		for(var _i=0; _i<_group.widgets.length; _i++){
			var _name = _group.widgets[_i];
			var _widget = sdk_catalog.widgets[_name];
			_menu[_name] = {label: _widget.label, icon: _widget.icon, page: _name, ex: ''};
			for(var _e=0; _e<_widget.examples.length; _e++){
				var _example = _widget.examples[_e];
				_menu[sdk_nav_id(_name, _example.slug)] = {
					label: stdlib.htmlentities(_example.title), parent: _name, page: _name, ex: _example.slug
				};
			}
		}
		return _menu;
	}

	function sdk_nav_id(_page, _ex){
		return _page + '/' + _ex;
	}

	// Destacar no menu o componente e o exemplo da tela
	function sdk_nav_refresh(){
		var _nav = sdk_dom('sdk_nav');
		var _old = _nav.querySelector('.sdk-nav-current');
		if(_old) _old.classList.remove('sdk-nav-current');

		for(var _i=0; _i<sdk_catalog.groups.length; _i++){
			var _group = sdk_catalog.groups[_i];
			var _sid = 'sdk_nav_' + _group.id;
			if(_group.widgets.indexOf(sdk_current.page) < 0){
				jtree_unselect(_sid);
				continue;
			}
			jtree_open(_sid, sdk_current.page);
			if(!sdk_current.ex || !jtree_select(_sid, sdk_nav_id(sdk_current.page, sdk_current.ex))) jtree_unselect(_sid);

			// depois de jtree_*, que reescreve as classes das linhas
			var _tree = jtree_obj(_sid);
			var _row = sdk_dom(jtree_dom_id(_tree, _tree.nodes[sdk_current.page], 'row'));
			_row.classList.add('sdk-nav-current');
			var _selected = _nav.querySelector('.jtree_selected') || _row;
			_selected.scrollIntoView({block: 'nearest'});
		}
	}


// ------------------------------------------------------------------ busca

	function sdk_search_init(){
		var _input = sdk_dom('sdk_search');
		_input.addEventListener('input', sdk_search_run);
		_input.addEventListener('keydown', function(_ev){
			if(_ev.key=='Escape'){ sdk_search_clear(); _input.blur(); }
			if(_ev.key=='ArrowDown' || _ev.key=='ArrowUp'){ _ev.preventDefault(); sdk_search_move(_ev.key=='ArrowDown' ? 1 : -1); }
			if(_ev.key=='Enter'){
				var _active = sdk_dom('sdk_results').querySelector('.is-active');
				if(_active) _active.click();
			}
		});
		// atalho: barra foca a busca
		document.addEventListener('keydown', function(_ev){
			if(_ev.key!='/' || _ev.ctrlKey || _ev.metaKey || _ev.altKey) return;
			if(/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
			_ev.preventDefault();
			_input.focus();
		});
	}

	// Minusculas e sem acento, para "grafico" encontrar "Gráfico"
	function sdk_search_plain(_text){
		return _text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
	}

	function sdk_search_run(){
		var _words = sdk_search_plain(sdk_dom('sdk_search').value).split(/\s+/).filter(Boolean);
		var _box = sdk_dom('sdk_results');
		_box.hidden = !_words.length;
		sdk_dom('sdk_nav').hidden = !!_words.length;
		_box.textContent = '';
		if(!_words.length) return;

		for(var _g=0; _g<sdk_catalog.groups.length; _g++){
			sdk_catalog.groups[_g].widgets.forEach(function(_name){
				var _widget = sdk_catalog.widgets[_name];
				_widget.examples.forEach(function(_example){
					var _text = sdk_search_plain(_name + ' ' + _widget.label + ' ' + _example.title + ' ' + _example.description);
					if(!_words.every(function(_word){ return _text.indexOf(_word) >= 0; })) return;
					var _link = document.createElement('a');
					var _small = document.createElement('small');
					_link.href = sdk_url(_name, _example.slug);
					_link.setAttribute('data-page', _name);
					_link.setAttribute('data-ex', _example.slug);
					_link.textContent = _example.title;
					_small.textContent = _widget.label;
					_link.appendChild(_small);
					_box.appendChild(_link);
				});
			});
		}
		if(_box.firstChild){
			_box.firstChild.classList.add('is-active');
		}else{
			var _empty = document.createElement('p');
			_empty.textContent = 'Nenhum exemplo encontrado.';
			_box.appendChild(_empty);
		}
	}

	function sdk_search_move(_offset){
		var _links = Array.from(sdk_dom('sdk_results').querySelectorAll('a'));
		var _index = _links.findIndex(function(_link){ return _link.classList.contains('is-active'); });
		var _next = _links[_index + _offset];
		if(!_next) return;
		_links[_index].classList.remove('is-active');
		_next.classList.add('is-active');
		_next.scrollIntoView({block: 'nearest'});
	}

	function sdk_search_clear(){
		sdk_dom('sdk_search').value = '';
		sdk_search_run();
	}


// ------------------------------------------------------------------ largura do menu

	function sdk_resizer_init(){
		var _sidebar = sdk_dom('sdk_sidebar');
		var _resizer = sdk_dom('sdk_resizer');
		// localStorage pode estar bloqueado
		try{ _sidebar.style.width = localStorage.getItem(_sdk_width_key) || ''; }catch(_e){}

		_resizer.onmousedown = function(_ev){
			_ev.preventDefault();
			document.body.classList.add('sdk-resizing');
			var _move = function(_ev){
				var _width = Math.min(window.innerWidth * 0.55, Math.max(240, _ev.clientX));
				_sidebar.style.width = (_width / window.innerWidth * 100).toFixed(2) + '%';
			};
			var _stop = function(){
				document.body.classList.remove('sdk-resizing');
				window.removeEventListener('mousemove', _move);
				window.removeEventListener('mouseup', _stop);
				try{ localStorage.setItem(_sdk_width_key, _sidebar.style.width); }catch(_e){}
			};
			window.addEventListener('mousemove', _move);
			window.addEventListener('mouseup', _stop);
		};
		_resizer.ondblclick = function(){
			_sidebar.style.width = '';
			try{ localStorage.removeItem(_sdk_width_key); }catch(_e){}
		};
	}


// ------------------------------------------------------------------ janela de debug
//
// Recebe o que o exemplo escreve com stdlib.logit() / stdlib.debug() (repassado por page.js).
// Exemplos que dependem do log (campo debug do catalogo) abrem a janela sozinhos; nos demais
// ela so aparece pelo botao. Se o usuario fecha a janela, ela nao abre mais sozinha
// naquele exemplo

	var _sdk_debug_lines = [];		// linhas do exemplo atual: {time, text}
	var _sdk_debug_max = 500;		// limite de linhas guardadas
	var _sdk_debug_auto = false;	// janela aberta pelo exemplo, e nao pelo usuario

	function sdk_debug_init(){
		sdk_dom('sdk_debug_button').onclick = function(){
			if(sdk_debug_is_open()) wide_close('sdk_debug');
			else sdk_debug_open(false);
		};
		// o iframe engoliria os movimentos do mouse ao arrastar a janela sobre ele
		document.addEventListener('mousedown', function(_ev){
			if(_ev.target.closest('#sdk_debug')) document.body.classList.add('sdk-dragging');
		}, true);
		window.addEventListener('mouseup', function(){ document.body.classList.remove('sdk-dragging'); });
		// manter a janela visivel quando o navegador encolhe
		window.addEventListener('resize', function(){
			var _win = sdk_dom('sdk_debug');
			if(!_win || !sdk_debug_is_open()) return;
			_win.style.left = Math.max(0, Math.min(_win.offsetLeft, window.innerWidth - _win.offsetWidth)) + 'px';
			_win.style.top = Math.max(0, Math.min(_win.offsetTop, window.innerHeight - _win.offsetHeight)) + 'px';
		});
	}

	function sdk_debug_is_open(){
		return !!wide_exist('sdk_debug');
	}

	// Exemplo em que o usuario fechou a janela: nele ela nao volta a abrir sozinha.
	// _value grava ('' = nenhum); sem parametro, consulta
	function sdk_debug_dismissed(_value){
		try{
			if('undefined'!=typeof(_value)) sessionStorage.setItem(_sdk_debug_key, _value);
			return sessionStorage.getItem(_sdk_debug_key) || '';
		}catch(_e){}
		return '';
	}

	function sdk_debug_example(){
		return sdk_current.page + '/' + sdk_current.ex;
	}

	// Troca de exemplo: comecar um log novo e abrir ou fechar a janela conforme a necessidade
	function sdk_debug_page(){
		var _found = sdk_example();
		sdk_debug_clear();
		if(_found && _found.example.debug){
			if(!sdk_debug_is_open() && sdk_debug_dismissed()!=sdk_debug_example()) sdk_debug_open(true);
		}else if(sdk_debug_is_open() && (_sdk_debug_auto || !_found)){
			wide_destroy('sdk_debug');
			sdk_debug_button_refresh();
		}
	}

	function sdk_debug_open(_is_auto){
		_sdk_debug_auto = _is_auto;
		if(!_is_auto) sdk_debug_dismissed('');
		var _width = Math.min(560, window.innerWidth - 40);

		wide('sdk_debug', {
			title: 'Debug',
			icon: 'lu:terminal',
			style: 'xblack',
			width: _width, height: 190,
			min_width: Math.min(300, _width), min_height: 120,
			x: window.innerWidth - _width - 36,
			y: window.innerHeight - 190 - 66,
			scroll: false,
			minimize: false,
			maximize: false,
			html: '<div class="sdk-debug">'
				+ '<div class="sdk-debug-bar"><span id="sdk_debug_source"></span>'
				+ '<button type="button" onclick="sdk_debug_clear();">Limpar</button>'
				+ '<button type="button" onclick="sdk_copy(sdk_debug_text(), this);">Copiar</button></div>'
				+ '<div class="sdk-debug-log" id="sdk_debug_log"></div>'
				+ '</div>',
			onload: sdk_debug_render,
			onclose: function(){
				sdk_debug_dismissed(sdk_debug_example());
				// o componente so esquece a janela depois deste evento
				window.setTimeout(sdk_debug_button_refresh, 0);
			}
		});
		sdk_debug_button_refresh();
	}

	// Linha vinda do exemplo: "1798394976: texto", com a hora em segundos
	function sdk_debug_add(_line){
		var _parts = /^(\d+): ([\s\S]*)$/.exec(_line);
		var _time = (_parts ? new Date(_parts[1] * 1000) : new Date());
		var _entry = {time: _time.toTimeString().substr(0, 8), text: (_parts ? _parts[2] : _line)};
		_sdk_debug_lines.push(_entry);
		if(_sdk_debug_lines.length > _sdk_debug_max) _sdk_debug_lines.shift();

		var _log = sdk_dom('sdk_debug_log');
		if(_log){
			// acompanhar o fim do log, a menos que o usuario tenha rolado para ler
			var _at_end = (_log.scrollHeight - _log.scrollTop - _log.clientHeight < 24);
			if(_sdk_debug_lines.length==1) _log.textContent = '';
			_log.appendChild(sdk_debug_row(_entry));
			while(_log.childNodes.length > _sdk_debug_max) _log.removeChild(_log.firstChild);
			if(_at_end) _log.scrollTop = _log.scrollHeight;
		}
		sdk_debug_button_refresh();
	}

	// textContent: o log pode conter html vindo do exemplo
	function sdk_debug_row(_entry){
		var _row = document.createElement('div');
		var _time = document.createElement('time');
		var _text = document.createElement('span');
		_time.textContent = _entry.time;
		_text.textContent = _entry.text;
		_row.appendChild(_time);
		_row.appendChild(_text);
		return _row;
	}

	function sdk_debug_render(){
		var _log = sdk_dom('sdk_debug_log');
		if(!_log) return;
		var _found = sdk_example();
		sdk_dom('sdk_debug_source').textContent = (_found ? _found.widget.label + ' / ' + _found.example.title : '');
		_log.textContent = '';
		if(!_sdk_debug_lines.length){
			var _empty = document.createElement('p');
			_empty.textContent = 'Os eventos do exemplo aparecem aqui.';
			_log.appendChild(_empty);
		}
		_sdk_debug_lines.forEach(function(_entry){ _log.appendChild(sdk_debug_row(_entry)); });
		_log.scrollTop = _log.scrollHeight;
	}

	function sdk_debug_clear(){
		_sdk_debug_lines = [];
		sdk_debug_render();
		sdk_debug_button_refresh();
	}

	function sdk_debug_text(){
		return _sdk_debug_lines.map(function(_entry){ return _entry.time + ' ' + _entry.text; }).join('\n');
	}

	function sdk_debug_button_refresh(){
		var _count = sdk_dom('sdk_debug_count');
		_count.hidden = !_sdk_debug_lines.length;
		_count.textContent = (_sdk_debug_lines.length >= _sdk_debug_max ? _sdk_debug_max + '+' : _sdk_debug_lines.length);
		sdk_dom('sdk_debug_button').setAttribute('aria-pressed', sdk_debug_is_open() ? 'true' : 'false');
	}
