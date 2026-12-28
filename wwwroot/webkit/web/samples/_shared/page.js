// Conteudo do iframe da demonstracao: liga a pagina a moldura (shell.js) e inicia o exemplo


	// Funcao da moldura, ou false se a pagina foi aberta sozinha ("abrir so o exemplo")
	function page_shell(_name){
		if(window.parent===window) return false;
		// a pagina pode estar no iframe de outro site
		try{ return ('function'==typeof(window.parent[_name]) ? window.parent[_name] : false); }catch(_e){ return false; }
	}

	function page_startup(){
		var _ready = page_shell('sdk_frame_ready');
		if(_ready) _ready(page_current.page, page_current.ex, page_current.title);

		page_icons();
		page_links();
		page_debug();
		page_hero();

		if('function'==typeof(startup_function)) startup_function();
	}

	// Icones das paginas de indice: <span data-icon="lu:nome">
	function page_icons(){
		var _list = document.querySelectorAll('.cat [data-icon]');
		for(var _i=0; _i<_list.length; _i++)
			_list[_i].className = stdlib.icon_class(_list[_i].getAttribute('data-icon'), 'lu', true);
	}

	// Links para outras paginas da demo: a moldura navega e cuida do historico e do menu
	function page_links(){
		var _open = page_shell('sdk_open');
		if(!_open) return;
		document.addEventListener('click', function(_ev){
			var _link = _ev.target.closest ? _ev.target.closest('a[data-page]') : false;
			if(!_link || _ev.ctrlKey || _ev.metaKey || _ev.shiftKey || _ev.button) return;
			_ev.preventDefault();
			_open(_link.getAttribute('data-page'), _link.getAttribute('data-ex'));
		});
	}

	// stdlib.logit() escreve em #debug, que aqui fica oculto: repassar cada linha para a
	// janela de debug da moldura ou, sem moldura, para o console
	function page_debug(){
		var _panel = document.getElementById('debug');
		if(!_panel) return;
		var _add = page_shell('sdk_debug_add');
		if(!_add){
			stdlib.debug_console = 1;
			return;
		}
		new MutationObserver(function(_changes){
			for(var _i=0; _i<_changes.length; _i++)
				for(var _n=0; _n<_changes[_i].addedNodes.length; _n++)
					_add(_changes[_i].addedNodes[_n].textContent);
		}).observe(_panel, {childList: true});
	}

	// Pagina inicial: executar o trecho de codigo exibido
	function page_hero(){
		var _button = document.getElementById('hero_run');
		if(!_button) return;
		_button.onclick = function(){
			(new Function(document.getElementById('hero_code').textContent))();
		};
	}


// ------------------------------------------------------------------ codigo alterado pelo visitante (run=1)
//
// O servidor entrega a saida original do exemplo em _output; os trechos entre os marcadores
// sao trocados aqui pelo texto dos editores, que so existe na moldura

	var _page_run = {url: '', offset: 0, lines: 0};	// script com o codigo alterado, para localizar erros

	function page_run_write(_output){
		var _get = page_shell('sdk_run_code');
		var _code = (_get ? _get(page_current.page, page_current.ex) : false);
		if(_code){
			_output = page_run_html(_output, _code.html);
			_output = page_run_script(_output, _code.js);
			window.addEventListener('error', function(_ev){ page_run_error(_ev.message, _ev.filename, _ev.lineno, _ev.error); });
			window.addEventListener('unhandledrejection', function(_ev){ page_run_error(String(_ev.reason), '', 0, _ev.reason); });
		}
		document.write(_output);
	}

	// Posicoes do trecho entre dois marcadores, ou false
	function page_run_cut(_text, _mark_start, _mark_end){
		var _start = _text.indexOf(_mark_start);
		var _end = _text.indexOf(_mark_end, _start);
		return (_start < 0 || _end < 0 ? false : {start: _start + _mark_start.length, end: _end});
	}

	function page_run_html(_output, _html){
		var _cut = page_run_cut(_output, '<!-- //@html-start -->', '<!-- //@html-end -->');
		if(!_cut) return _output;
		return _output.slice(0, _cut.start) + '\n' + _html + '\n' + _output.slice(_cut.end);
	}

	// O <script> do exemplo vira um arquivo em memoria: a linha informada nos erros e' a do
	// arquivo, e um "</script>" dentro de uma string do codigo nao fecha a tag
	function page_run_script(_output, _js){
		var _cut = page_run_cut(_output, '//@script-start', '//@script-end');
		if(!_cut) return _output;
		var _tag = _output.lastIndexOf('<script', _cut.start);
		var _open = _output.indexOf('>', _tag) + 1;
		var _close = _output.indexOf('</script>', _cut.end);
		var _before = _output.slice(_open, _cut.start) + '\n';

		_page_run.offset = _before.split('\n').length - 1;
		_page_run.lines = _js.split('\n').length;
		_page_run.url = URL.createObjectURL(new Blob([_before + _js + '\n' + _output.slice(_cut.end, _close)], {type: 'text/javascript'}));
		return _output.slice(0, _tag) + '<script src="' + _page_run.url + '">' + _output.slice(_close);
	}

	// Avisar a moldura, com a linha do editor quando o erro passou pelo codigo do visitante
	function page_run_error(_message, _file, _line, _error){
		var _report = page_shell('sdk_run_error');
		// aviso do navegador sobre medidas, nao e' erro do codigo
		if(!_report || /^ResizeObserver/.test(_message)) return;
		if(_file!=_page_run.url){
			// erro dentro do SDK: procurar na pilha a linha que fez a chamada
			var _stack = String(_error && _error.stack || '').split(_page_run.url + ':');
			_line = (_page_run.url && _stack.length > 1 ? parseInt(_stack[1], 10) : 0);
		}
		_line -= _page_run.offset;
		if(!(_line >= 1 && _line <= _page_run.lines)) _line = 0;
		_report(page_current.page, page_current.ex, String(_message).replace(/^Uncaught /, ''), _line);
	}
