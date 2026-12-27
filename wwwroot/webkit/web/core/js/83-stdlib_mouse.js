

/* capturar evento global relacionado a mouse */

	// objeto container de todas as funcoes genericas
	stdlib_mouse = {};
	stdlib_mouse.x=0;
	stdlib_mouse.y=0;
	stdlib_mouse.lx=0;
	stdlib_mouse.ly=0;
	stdlib_mouse.cx=0;
	stdlib_mouse.cy=0;
	stdlib_mouse.fx=0;
	stdlib_mouse.fy=0;
	stdlib_mouse.px=0;
	stdlib_mouse.py=0;

	// retornar posicoes simples
	stdlib_mouse.getX = function(){
		return(stdlib_mouse.x);
	}
	stdlib_mouse.getY = function(){
		return(stdlib_mouse.y);
	}
	stdlib_mouse.getPos = function(){
		var _export = {
			x:  stdlib_mouse.x,
			y:  stdlib_mouse.y,
			lx: stdlib_mouse.lx,
			ly: stdlib_mouse.ly,
			cx: stdlib_mouse.cx,
			cy: stdlib_mouse.cy,
			fx: stdlib_mouse.fx,
			fy: stdlib_mouse.fy,
			px: stdlib_mouse.px,
			py: stdlib_mouse.py
		};
		//stdlib_mouse.debug();
		return(_export);
	}

	/* slots internos, evitar multiplos anexos no evento do navegador
		Reservas:
			0=(nao usar)
			1=WIDE
			2=jsMENU
			3=jSLIDER
			4=jMAINmenu
			5=jFRAME
			6=uform_select
	
	stdlib_mouse.slots_move = new Ar ray();
	stdlib_mouse.slots_down = new Ar ray();
	stdlib_mouse.slots_up = new Ar ray();
	stdlib_mouse.slots_click = new Ar ray();

	*/

	stdlib_mouse.slots_move = {};
	stdlib_mouse.slots_down = {};
	stdlib_mouse.slots_up = {};
	stdlib_mouse.slots_click = {};


	// descobrir posicao de mouse com suporte a multi-navegadores
	stdlib_mouse.mouse_coord = function(event) {
		event = event || window.event;
		var _x = 0;
		var _y = 0;
		var _cx = event.clientX;
		var _cy = event.clientY;
		var _lx = (document.documentElement || document.boly).scrollLeft;
		var _ly = (document.documentElement || document.boly).scrollTop;
		var _fx = stdlib.toint(event.x) || stdlib.toint(event.pageX + window.pageXOffset);
		var _fy = stdlib.toint(event.y) || stdlib.toint(event.pageY + window.pageYOffset);
		var _px = event.pageX;
		var _py = event.pageY;

		// escobrir
		_x = (event.pageX || _cx + _lx);
		_y = (event.pageY || _cy + _ly);

		// exportar
		stdlib_mouse.x=_x;
		stdlib_mouse.y=_y;
		stdlib_mouse.lx=_lx;
		stdlib_mouse.ly=_ly;
		stdlib_mouse.cx=_cx;
		stdlib_mouse.cy=_cy;
		stdlib_mouse.fx=_fx;
		stdlib_mouse.fy=_fy;
		stdlib_mouse.px=_px;
		stdlib_mouse.py=_py;

		
		//stdlib_mouse.debug();
	}

	stdlib_mouse.debug = function(){
		_debug = 'mouse_coord()<pre>';
		_debug+= ' abs['+stdlib_mouse.x  +'/'+ stdlib_mouse.y  +']'+"\n";
		_debug+= ' cli['+stdlib_mouse.cx +'/'+ stdlib_mouse.cy +']'+"\n";
		_debug+= ' srl['+stdlib_mouse.lx +'/'+ stdlib_mouse.ly +']'+"\n";
		_debug+= ' fix['+stdlib_mouse.fx +'/'+ stdlib_mouse.fy +']'+"\n";
		//_debug+= ' win['+window.event.clientX +'/'+ window.event.clientY +']'+"\n";
		_debug+= ' pag['+stdlib_mouse.px +'/'+ stdlib_mouse.py +']'+"\n";
		_debug+= '</pre>';
		stdlib.set_html('info', _debug);
		//stdlib.debug('info', _debug);
	} 

	// receptor de captura do evento - mouse move
	stdlib_mouse.mousemove = function(e){
		stdlib_mouse.mouse_coord(e);
		// executar slots move
		for(var slt_id in stdlib_mouse.slots_move)
			if('function' == typeof(stdlib_mouse.slots_move[slt_id])) stdlib_mouse.slots_move[slt_id](e);
	}
	// receptor de captura do evento - mouse down
	stdlib_mouse.mousedown = function(e){
		// executar slots down
		var slt_id;
		for(slt_id in stdlib_mouse.slots_down){
			if('function'==typeof(stdlib_mouse.slots_down[slt_id])){
				stdlib_mouse.slots_down[slt_id](e);
			}
		}

	}
	// receptor de captura do evento - mouse up
	stdlib_mouse.mouseup = function(e){

		// executar slots up
		var slt_id;
		for(slt_id in stdlib_mouse.slots_up){
			if('function'==typeof(stdlib_mouse.slots_up[slt_id])){
				stdlib_mouse.slots_up[slt_id](e);
			}
		}
	
	}
	// receptor de captura do evento - click
	stdlib_mouse.click = function(){

		// executar slots click
		var slt_id;
		for(slt_id in stdlib_mouse.slots_click){
			if('function'==typeof(stdlib_mouse.slots_click[slt_id])){
				stdlib_mouse.slots_click[slt_id]();
			}
		}


	}


	// instalar stdlib_mouse nos eventos do navegador
	stdlib_mouse.installed = false;
	stdlib_mouse.install = function(){
		if(!stdlib_mouse.installed){
			stdlib_mouse.installed=true;
			/* integrar com eventos do navegador: sem comentarios quanto ao IE... */
			if(document.addEventListener){
				document.addEventListener('mousemove',stdlib_mouse.mousemove,false);
				document.addEventListener('mousedown',stdlib_mouse.mousedown,false);
				document.addEventListener('mouseup',stdlib_mouse.mouseup,false);
				document.addEventListener('click',stdlib_mouse.click,false);
			}else if(document.attachEvent){
				document.attachEvent('onmousemove', stdlib_mouse.mousemove);
				document.attachEvent('onmousedown', stdlib_mouse.mousedown);
				document.attachEvent('onmouseup', stdlib_mouse.mouseup);
				document.attachEvent('click', stdlib_mouse.click);
			}else{
				alert("stdlib::mouse() Unknow environment");
			}
		}
	}

	// executar instalacao
	stdlib_mouse.install();

// --------------------------------------------------------------- mouse frame - quadro para seguir o mouse

	// propriedade do quadro
	stdlib_mouse.frame = {
		status: 0,		// status: 0=ocultar, 1=exibir
		timeout: 0,		// tempo de exibicao do frame, 0: infinito, >=1: retirar automaticamente
		destroy: 0      // numnero do processo de timeout para destruicao do frame
	};


	// Exibir quadro
	// Argumentos:
	// _properties:
	//     width: largura
	//     height: altura
	//     html: html de preenchimento
	//     style: estilo adicional
	//
	stdlib_mouse.mouse_frame_show = function(_properties){

		// Argumentos padronizados
		var _obj = stdlib.objjoin(_properties,
			{
				width: 200,
				height: 100,
				marginx: 10,
				marginy: 10,
				timeout: 0,
				html: '',
				style: 'border: 1px solid #999; background-color: #fff;',
				class: ''
			} 
		);

		// Exportar para variavel global
		for(var _k in _obj) stdlib_mouse.frame[_k] = _obj[_k];

		// criar DOM mouse_frame
		var _created = 0;
		var _frame = stdlib.getdom('mouse_frame');
		if(_frame){
			// ja existe, bug ou dupla invocacao
			_created = 0;
		}else{
			// nao existe
			_created = 1;
			var _frame = document.createElement('div');
		}

		/* inserir html da janela ja com medidas e posicoes preparadas, variaveis novas na lista */
		_frame.innerHTML = _obj.html;

		var _style = "left:" + (stdlib_mouse.x + stdlib_mouse.frame.marginx) + "px; top:" + (stdlib_mouse.y + stdlib_mouse.frame.marginy) + "px;";
		_style += "width:" + (_obj.width) + "px;";
		_style += "height:" + (_obj.height) + "px;";
		_style += "z-index: 9888111000; position: absolute; display: block; ";

		// Estilo adicional
		if(_obj.style!='')_style += _obj.style;

		/* preencher atributos */
		_frame.setAttribute('id', 'mouse_frame');
		_frame.setAttribute('style', _style);
		_frame.setAttribute('class', _obj.class);

		/* afiliar janela a DOM wide */
		if(_created) {
			var _body = document.getElementsByTagName('body')[0];
			_body.appendChild(_frame);
		}

		// Destruir timeout ativo
		if(stdlib_mouse.frame.destroy) {
			clearTimeout(stdlib_mouse.frame.destroy);
			stdlib_mouse.frame.destroy = 0;
		}

		// Ativar auto-destruicao por timeout
		if(_obj.timeout){
			stdlib_mouse.frame.destroy = setTimeout(function(){ stdlib_mouse.mouse_hide_frame(); }, _obj.timeout);
		}

		stdlib_mouse.frame.status = 1;
		return;
	}

	stdlib_mouse.mouse_hide_frame = function(){

		// destruir DOM mouse_frame
		stdlib.domdelete('mouse_frame');
		
		stdlib_mouse.frame.status = 0;
		return;
	}

	// Funcao para mover frame do mouse quando o mesmo estiver visivel
	stdlib_mouse.mouse_move_frame = function(){

		// Frame nao existe, ignorar
		if(!stdlib_mouse.frame.status) return;

		// Jogar posicao do mouse no frame
		var _frame = stdlib.getdom('mouse_frame');
		if(_frame){
			stdlib_mouse.frame.x = (stdlib_mouse.x);
			stdlib_mouse.frame.y = (stdlib_mouse.y);
			_frame.style.left = (stdlib_mouse.x + stdlib_mouse.frame.marginx) + 'px';
			_frame.style.top = (stdlib_mouse.y + stdlib_mouse.frame.marginy) + 'px';
		}
		return;
	}

	// Funcao ao apertar o botao principal do mouse
	// stdlib_mouse.frame_mouse_down = function(){}

	// Funcao ao soltar o botao principal do mouse
	// stdlib_mouse.mouse_up_frame = function(){}

	// Funcao de completar o click (apertar e soltar)
	// stdlib_mouse.frame_mouse_click = function(){}

	// Setup
	stdlib_mouse.slots_move[0] = stdlib_mouse.mouse_move_frame;
	//stdlib_mouse.slots_down[0] = stdlib_mouse.frame_mouse_down;
	stdlib_mouse.slots_up[0] = stdlib_mouse.mouse_up_frame;
	//stdlib_mouse.slots_click[0] = stdlib_mouse.frame_mouse_click;

//	stdlib_mouse.slots_move = {};
//	stdlib_mouse.slots_down = {};
//	stdlib_mouse.slots_up = {};
//	stdlib_mouse.slots_click = {};

	// stdlib_mouse.mouse_frame_show({width: 100, height: 100, html: 'Ola mouse'});
	// stdlib_mouse.mouse_frame_show({width: 100, height: 100, html: 'Ola mouse', timeout: 2000});





