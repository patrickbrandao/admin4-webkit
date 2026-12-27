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
