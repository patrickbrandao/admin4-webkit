
/* capturar evento global relacionado a documento */

	// objeto container de todas as funcoes genericas
	stdlib_document = {};
	stdlib_document.width=1000;
	stdlib_document.height=800;

	
	// retornar posicoes simples
	stdlib_document.getWidth = function(){
		var w = document.body.getBoundingClientRect().width;
		stdlib_document.width = (w);
		return w;
		/*
		var wmax = Math.max(document.documentElement["clientWidth"], document.body["scrollWidth"], document.documentElement["scrollWidth"], document.body["offsetWidth"], document.documentElement["offsetWidth"])
		stdlib_document.width = (wmax);	
		// Antes, apenas:
		return(stdlib_document.width);
		*/
	}
	stdlib_document.getHeight = function(){
		var h = document.body.getBoundingClientRect().height;
		stdlib_document.width = (h);
		return h;

		// antes, apenas:
		//return(stdlib_document.height);
	}
	stdlib_document.getSize = function(){ return({width:stdlib_document.getWidth(),height:stdlib_document.getHeight()});}


	/* slots internos, evitar multiplos anexos no evento do navegador
		Reservas:
			0=(nao usar)
			1=WIDE
			2=jsMENU
			3=jSLIDER
			4=jMAINmenu
			5=jFRAME
			6=uform_select

	*/
	//stdlib_document.slots_load = new Ar ray();
	//stdlib_document.slots_unload = new Ar ray();
	//stdlib_document.slots_resize = new Ar ray();

	stdlib_document.slots_load = {};
	stdlib_document.slots_unload = {};
	stdlib_document.slots_resize = {};
	stdlib_document.slots_keydown = {};

	// receptor de captura do evento - pagina carregada
	stdlib_document.onload = function(){
		// executar slots load
		var slt_id;
		for(slt_id in stdlib_document.slots_load)
			if('function'==typeof(stdlib_document.slots_load[slt_id]))
				stdlib_document.slots_load[slt_id]();
	}

	// receptor de captura do evento - pagina des carregada
	stdlib_document.unload = function(){
		// executar slots load
		var slt_id;
		for(slt_id in stdlib_document.slots_unload)
			if('function'==typeof(stdlib_document.slots_unload[slt_id]))
				stdlib_document.slots_unload[slt_id]();
	}

	// receptor de captura do evento - alterar tamanho da pagina
	stdlib_document.resize = function(){
		// executar slots resize
		var slt_id;
		for(slt_id in stdlib_document.slots_resize)
			if('function'==typeof(stdlib_document.slots_resize[slt_id]))
				stdlib_document.slots_resize[slt_id]();
	}


	// tecla precionada
	stdlib_document.keydown = function(_e){
		var _key = 0;
		try{
			_key =  _e.keyCode;
		} catch(_e){}
		if(_key){
			// procurar eventos hospedados
			//stdlib.set_html('keylog', 'document: '+_key);
			for(var slt_id in stdlib_document.slots_keydown)
				if('function'==typeof(stdlib_document.slots_keydown[slt_id]))
					stdlib_document.slots_keydown[slt_id](_key);
				//- if
			//- for
		}
	}


	// travar/destravar selecao de documento
	stdlib_document.selectable = function(status){
		if(status)
			document.onselectstart=null;
		else
			document.onselectstart=new Function ("return false");
	}

	// instalar stdlib_document nos eventos do navegador
	stdlib_document.installed = false;

	stdlib_document.install = function(){
		if(!stdlib_document.installed){
			stdlib_document.installed=true;

			/* integrar com eventos do navegador: sem comentarios quanto ao IE... */
			if(document.addEventListener){
				document.addEventListener('onload',stdlib_document.onload,false);
				document.addEventListener('unload',stdlib_document.unload,false);
				document.addEventListener('resize',stdlib_document.resize,false);
				document.addEventListener('keydown',stdlib_document.keydown,false);
			}else if(document.attachEvent){
				document.attachEvent('onload',stdlib_document.onload);
				document.attachEvent('unload',stdlib_document.unload);
				document.attachEvent('resize',stdlib_document.resize);
				document.attachEvent('keydown',stdlib_document.keydown);
			}else{
				alert("stdlib::document() Unknow environment");
			}
		}
	}

	// executar instalacao
	stdlib_document.install();



