/* funcoes para integrar com palco principal do navegador */
	
	// eventos ipad
/*
	function jslider_touchstart(e){
	//	stdlib.debug("TOUCH START", true);
		//jslider_mousemove(e);
	}
	function jslider_touchmove(e){
	//	stdlib.debug("TOUCH MOVE", true);
	}
	function jslider_touchend(e){
	//	stdlib.debug("TOUCH END", true);
	}
*/

	// click na regua
	function jslider_rule_click(_nid, t, e){

//stdlib.logit(_nid+" - jslider_rule_click()");

		/* movimentacao do modo drag-and-drop */
		e = e ? e : window.event;
		_x = (e.clientX);
		_y = (e.clientY);

		/* obter posicionamento relativo do elemento que envolve o selector */
		var slider = stdlib.getdom(jslider_list[_nid].domid);
		var selector = stdlib.getdom(jslider_list[_nid].selector);
		var _value = jslider_list[_nid].value;

		/* obter elementos do slider */
		var sel_x = selector.offsetLeft;
		var sld_x = slider.offsetLeft;
		var sld_data = stdlib.getdommetrics(jslider_list[_nid].domid);

		/* posicao relativa do mouse quanto a tag mestre do slider */
		var _relative_x = _x - sld_data.ax;
		var set_x = _relative_x-16;

		/* limites ao minimo e maximo */
		if(set_x<jslider_list[_nid].min_x) set_x=jslider_list[_nid].min_x;
		if(set_x>=jslider_list[_nid].max_x) set_x=jslider_list[_nid].max_x;

		/* mover seletor */
		jslider_setx(_nid, set_x, true);

		// onchange
		//stdlib.logit(_nid+" - jslider_rule_click() value="+_value+" set="+set_x);


	}
	
	
	/* captura do evento mousedown do navegador */
	function jslider_mousedown(e) {
		e = e ? e : window.event;
		
	
		/* procurar por elemento com nid='nnn' e classe 'dragable'*/
		var _target = document.all ? e.srcElement : e.target;
		if(!_target){
		//	stdlib.debug("NO TARGET", true);
			return;
		}

		jslider_app.started = (/slider_selector/.test(_target.className));
		var _nid = 0;
		if(!jslider_app.started){
		//	stdlib.debug("NO STARTED", true);
			return;
		}

		/* obter _nid dos nomes de classe */
		var classes = stdlib.explode(' ',_target.className);
		var _x;
		for(_x in classes) if(stdlib.is_numeric(classes[_x])) _nid = stdlib.toint(classes[_x]);
		/* abortar se _nid nao for identificada */
		if(!(_nid || 'object'==typeof(jslider_list[_nid]))){
		//	stdlib.debug("NO COMPONENT EXIST", true);
			return;
		}

		/* modo drag-and-drop */
		if(jslider_app.started){
			// coletar dados
			var _dom_pos = stdlib.getabsolutepos();
			jslider_app.drag_element = stdlib.getdom(jslider_list[_nid].domid);
	
			var selector = stdlib.getdom(jslider_list[_nid].selector);
			if(!selector){
			//	stdlib.debug("NO SELECTOR", true);
				return(false);
			}

			if(!jslider_app.drag_element) return;
			/* iniciar drag nesse slider */
			jslider_app.drag_x = e.clientX - jslider_app.drag_element.offsetLeft;
			jslider_app.drag_y = e.clientY - jslider_app.drag_element.offsetTop;
			jslider_app.started = true;
			jslider_app.drag_nid = _nid;
			
			// desativar selecao de texto no navegador
			stdlib_document.selectable(false);
			
			/* pegar posicao atual do selector */
			jslider_app.selector_x =  selector.offsetLeft;

			return;
		}

	}

	/* captura do evento mousemove do navegador */
	function jslider_mousemove(e) {
		var _x = 0;
		var _y = 0;
		if(!jslider_app.started){
			return;
		}
		/* desativar selecao quando slider estiver em movimento */
		//document.onselectstart=new Function ("return false");

		/* carregar propriedades da janela */
		var _nid = jslider_app.drag_nid;
		if(!_nid || 'object'!=typeof(jslider_list[_nid])) return;

		/* movimentacao do modo drag-and-drop */
		e = e ? e : window.event;
		_x = (e.clientX);
		_y = (e.clientY);

		if(jslider_app.started){
			/* mover e armazenar posicao na janela em jslider_list */
			if(_x>=0 && (!jslider_app.width||_x<jslider_app.width)) jslider_list[_nid]._x = stdlib.toint(_x);
			if(_y>=0 && (!jslider_app.height||_y<jslider_app.height)) jslider_list[_nid]._y = stdlib.toint(_y);
			
			/* obter posicionamento relativo do elemento que envolve o selector */
			var slider = stdlib.getdom(jslider_list[_nid].domid);
			var selector = stdlib.getdom(jslider_list[_nid].selector);

			/* obter elementos do slider */
			var sel_x = selector.offsetLeft;
			var sld_x = slider.offsetLeft;
			var sld_data = stdlib.getdommetrics(jslider_list[_nid].domid);

			/* posicao relativa do mouse quanto a tag mestre do slider */
			var _relative_x = _x - sld_data.ax;
			var set_x = _relative_x-16;

			/* limites ao minimo e maximo */
			if(set_x<jslider_list[_nid].min_x)set_x=jslider_list[_nid].min_x;
			if(set_x>=jslider_list[_nid].max_x) set_x=jslider_list[_nid].max_x;
			/* mover seletor */
			jslider_setx(_nid, set_x);

		}

	}

	// captura do evento mouseup do navegador
	function jslider_mouseup(e){

		// reativar selecao de texto no navegador
		stdlib_document.selectable(true);

		// finalizar possiveis eventos de slider
		var _nid = jslider_app.drag_nid;
		jslider_app.started=false;
		
		// abordar caso nao seja um evento envolvido com slider
		if(!jslider_checkup(_nid)) return;
		
		// evento onchange do usuario
		/*
		if('function'==typeof(jslider_list[_nid].onchange)){
			var _v = (0+jslider_list[_nid].value);
			var _n = (0+_nid);
			stdlib.logit("jslider_mouseup calling onchange("+_n+", "+_v+")")
			jslider_list[_nid].onchange(_n, _v);
		}

		// evento onchange do uform mestre
		if('function'==typeof(jslider_list[_nid].onformchange)){
			var _v = (0+jslider_list[_nid].value);
			var _n = (0+_nid);
			stdlib.logit("jslider_mouseup calling onformchange("+_n+", "+_v+")")
			jslider_list[_nid].onformchange(_n, _v);
		}
		*/
	
		// salvar posicao do selector
		if(_nid) jslider_app.drag_nid=0;
	
	}


