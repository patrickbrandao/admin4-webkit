// Biblioteca para montar input tipo slider

	// funcao de inicialização dos eventos e disparo remoto
	function jslider(_sid, _input_options){
		// importar objeto: propriedades
		if('object'!=typeof(_input_options)) _input_options = {};
		_input_options.sid = _sid;

		var _slider = jslider_properties(_sid, _input_options);
		var _nid = _slider.nid;

		// limpar caso atual esteja em uso
		jslider_destroy(_nid);

		// caso objeto DOM seja informado, ele precisa existir!
		if(_slider.domid=='') return(-1);
		
		// construir HTML do slider
		if(!stdlib.getdom(_slider.domid)) return(-2);

		// instalar slider nos eventos do navegador
		jslider_install();

		// exportar objeto
		jslider_list[_nid]=_slider; _slider = false;

		// instalar css
		stdlib.css(jslider_list[_nid].domid, "jslider jslider_"+jslider_list[_nid].style);
		stdlib.set_html(jslider_list[_nid].domid, jslider_html(_nid));
		stdlib.style(jslider_list[_nid].domid, {width: jslider_list[_nid].width, height: 20});

		// ajustar valor dentro da faixa aceitavel
		_actual_value = stdlib.int_num_interval(jslider_list[_nid].value, jslider_list[_nid].interval);
		// carregar valor inicial dentro da faixa permitida
		if(_actual_value <= jslider_list[_nid].min) _actual_value = jslider_list[_nid].min;
		if(_actual_value >= jslider_list[_nid].max) _actual_value = jslider_list[_nid].max;

		// setar
		jslider_set(_nid, _actual_value);

		return(_nid);
	}


	// Obter objeto do componente
	function jslider_component_get(_nid){
		if('object'==typeof(jslider_list[_nid])) return jslider_list[_nid];
		return false;
	}

	function jslider_reply(){
		return false;
	}

	// Obter propriedade do slider
	function jslider_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jslider_list[_nid])) return false;
		var _obj = jslider_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		return (_obj[_propertie_name]);
	}


	// recarregar slider
	function jslider_reload(_xid, _obj){
		var _nid = stdlib.importxid(_xid);
		var _sid = '';
		if('object'!=typeof(jslider_list[_nid])) return false;
		if('object'!=typeof(_obj)) return false;
		_sid = (jslider_list[_nid].sid);

		// unir objeto atual com objeto novo
		var _old_obj = (jslider_list[_nid]);
		var _new_obj = (_old_obj);
		// adicionar novas propriedades as anteriores
		for(var _idx in _obj) _new_obj[_idx] = _obj[_idx];

		var _slider = jslider_properties(_sid, _new_obj);
		var _nid = _slider.nid;

		// limpar caso atual esteja em uso
		jslider_destroy(_nid);

		// exportar objeto
		jslider_list[_nid]=_slider; _slider = false;

		// instalar css
		stdlib.css(jslider_list[_nid].domid, "jslider jslider_"+jslider_list[_nid].style);
		stdlib.set_html(jslider_list[_nid].domid, jslider_html(_nid));
		stdlib.style(jslider_list[_nid].domid, {width: jslider_list[_nid].width, height: 20});

		// carregar valor inicial
		if(jslider_list[_nid].value<=jslider_list[_nid].min)jslider_list[_nid].value=jslider_list[_nid].min;
		jslider_set(_nid, jslider_list[_nid].value);

		return(_nid);
	}

	// funcao para setar valor no dom de destino
	function jslider_export(_nid){
		var _value = jslider_list[_nid].value;

		// alterar valor no campo alvo
		if(jslider_list[_nid].setid!='') stdlib.setvalue(jslider_list[_nid].setid, _value);
	}

	// funcao para consolidar valor
	function jslider_onchange(_nid){
		//stdlib.logit("jslider_onchange("+_nid+") called");
		var _value = jslider_list[_nid].value;
		jslider_export(_nid);
		if('function'==typeof(jslider_list[_nid].onchange)) jslider_list[_nid].onchange(_nid, _value);
		// funcao do uform mestre
		if('function'==typeof(jslider_list[_nid].onformchange)) jslider_list[_nid].onformchange(_nid, _value);
	}

	// funcao para receber novo valor em tempo real
	function jslider_onmove(_nid, _value, ev){
		// exportar
		jslider_list[_nid].value = _value;
		jslider_export(_nid);
		// invocar evento
		if(ev=='move') if('function'==typeof(jslider_list[_nid].onslider)) jslider_list[_nid].onslider(_nid, _value);
	}
	
	// funcao para obter valor do slider
	function jslider_get(_xid){
		var _nid = stdlib.importxid(_xid);
		var _v = 0;
		if('object'==typeof(jslider_list[_nid])) _v = jslider_list[_nid].value;
		return(_v);
	}
	
	// funcao para setar valor no slider baseado no numero de valor
	function jslider_set(_xid, _actual_value){
		var _nid = stdlib.importxid(_xid);

		//stdlib.logit("jslider_set called, xid="+_xid+" _actual_value="+_actual_value);

		if('object'!=typeof(jslider_list[_nid])) return(false);
		var selector;
		var vlabel;
		selector = stdlib.getdom(jslider_list[_nid].selector);
		if(jslider_list[_nid].show_value) vlabel = stdlib.getdom(jslider_list[_nid].label);

		var fill = stdlib.getdom('jslider_rightside_'+jslider_list[_nid].sid);
		var max_x = jslider_list[_nid].max_x;
		var min_x = jslider_list[_nid].min_x;
		var _interval = jslider_list[_nid].interval;

		// jogar dentro da faixa aceitavel
		_actual_value = stdlib.int_num_interval(_actual_value, _interval);

		// limitar ao range aceito
		if(_actual_value>jslider_list[_nid].max) _actual_value = jslider_list[_nid].max;
		if(_actual_value<jslider_list[_nid].min) _actual_value = jslider_list[_nid].min;

		// alert('b');
		//stdlib.logit("jslider_set("+_xid+") B SET="+_actual_value);

		// calcular distancia em pixels do slider
		var _distance = max_x - min_x;

		//_actual_value = _actual_value - jslider_list[_nid].min;

		//stdlib.debug("C SET="+_actual_value, true);

		// valor relativo
		var _rel_value = _actual_value;
		if(jslider_list[_nid].min) _rel_value -= jslider_list[_nid].min;

		// calcular distancia em valores
		var _v_distance = jslider_list[_nid].max - jslider_list[_nid].min;

		// calcular quantidade de pixels movidos desde o minimo
		var _actual_pos = _distance * _rel_value / _v_distance;

		// mover ponteiro e fundo
		var _l = (_actual_pos+5)+'px';
		selector.style.left = _l;
		if(jslider_list[_nid].show_value) vlabel.style.left = _l;

		// preencher lado esquerdo e direito
		stdlib.style(jslider_list[_nid].leftside, {width: _actual_pos});
		stdlib.style(jslider_list[_nid].rightside, {left: _actual_pos+9, width: max_x-_actual_pos+9});
	
		var _w = _actual_pos+5;
		if(_w<=0)_w=0;
		if(fill.style) fill.style.width = (_w)+'px';

		// exportar valor alterado
		jslider_list[_nid].value = _actual_value;
		if(jslider_list[_nid].show_value){
			var _lbvalue = _actual_value;
			// verificar substituicao de valor de exibicao
			if('undefined'!=typeof(jslider_list[_nid].labels[_actual_value]) ){
				vlabel.innerHTML = jslider_list[_nid].labels[_actual_value];
			}else{
				vlabel.innerHTML = jslider_list[_nid].pretext + _lbvalue + jslider_list[_nid].postext;
			}
		}		
		jslider_export(_nid);
	}

	// funcao para mover ponteiro baseado em coordenadas
	function jslider_setx(_nid, set_x, _do_onchange){
		_do_onchange = ('undefined'==typeof(_do_onchange) || !_do_onchange) ? false : true;

		// stdlib.logit("jslider_setx called, _nid="+_nid+" set_x="+set_x);

		var selector = stdlib.getdom(jslider_list[_nid].selector);
		//var fill = stdlib.getdom('jslider_rightside_'+jslider_list[_nid].sid);
		var max_x = jslider_list[_nid].max_x;
		var min_x = jslider_list[_nid].min_x;

		var _max = jslider_list[_nid].max;
		var _min = jslider_list[_nid].min;
		var _interval = jslider_list[_nid].interval;

		// calcular distancia em pixels do slider
		var _distance = max_x - min_x;

		// calcular quantidade de pixels movidos desde o minimo
		var _actual_pos = set_x-(min_x);

		// calcular distancia em valores
		var _v_distance = jslider_list[_nid].max - jslider_list[_nid].min;

		// calcular valor atual representando pelos pixels movidos
		var _actual_value = stdlib.toint(_v_distance*_actual_pos/_distance)+jslider_list[_nid].min;
		
		// Ajustar ao intervalo aceitavel
		_actual_value = stdlib.int_num_interval(_actual_value, _interval);

		// Ajustar valor entre min e maximo aceitavel
		if(_actual_value > _max) _actual_value = _max;
		if(_actual_value < _min) _actual_value = _min;

		// Definir no objeto
		jslider_set(_nid, _actual_value);

		// exportar valor alterado
		jslider_onmove(_nid, _actual_value, 'move');
		
		// executar onchange
		if(_do_onchange){
			// evento onchange do usuario
			if('function'==typeof(jslider_list[_nid].onchange)){
				var _v = (0+jslider_list[_nid].value);
				var _n = (0+_nid);
				//stdlib.logit("jslider_setx(" + _nid + ") [A] calling onchange(" +_n+"+, "+_v+")");
				jslider_list[_nid].onchange(_n, _v);
			}
	
			// evento onchange do uform mestre
			if('function'==typeof(jslider_list[_nid].onformchange)){
				var _v = (0+jslider_list[_nid].value);
				var _n = (0+_nid);
				//stdlib.logit("jslider_setx("+_nid+") [A] calling onformchange("+_n+"+, "+_v+")");
				jslider_list[_nid].onformchange(_n, _v);
			}
		}
	}

	function jslider_install(){
		if(!jslider_app._installed){
			jslider_app._installed=true;
			// integrar com eventos do navegador: sem comentarios quanto ao IE...
			if(document.addEventListener){
				document.addEventListener('mousedown',jslider_mousedown,false);
				document.addEventListener('mousemove',jslider_mousemove,false);
				document.addEventListener('mouseup',jslider_mouseup,false);

			}else if(document.attachEvent){
				document.attachEvent('onmousemove', jslider_mousemove);
				document.attachEvent('onmousedown', jslider_mousedown);
				document.attachEvent('onmouseup', jslider_mouseup);
			}
		}
	}

