/* Biblioteca para obtencao de conteudo remoto de forma simples, rapida e flexiviel */

	// Nota: jprogress_clean() definida em 05-jprogress_sanity.js

	// retorna HTML estático do progress para uso de pura exibicao
	function jprogress_static(_options){

		/* importar objeto: propriedades */
		if('object'!=typeof(_options)) _options = {};
		_options.sid = 'static'+stdlib.rrandom(100,999);
		var _jprogress = jprogress_properties('static', _options);
		var _nid = _jprogress.nid;
		
		_jprogress.perc = _options.perc;
		_jprogress.started = 1;
		
		var _html = '<div class="jprogress jprogress_'+_jprogress.style+'" style="width: '+(_jprogress.width=='auto'||!_jprogress.width ? 'auto':stdlib.parse_style_size(_jprogress.width))+'">';
		_html += jprogress_html(_jprogress);
		_html += '</div>';
		
		/* criar HTML */
		return(_html);

	}

	/* funcao de inicialização dos eventos e disparo remoto */
	function jprogress(_sid, _options){

		/* importar objeto: propriedades */
		if('object'!=typeof(_options)) _options = {};
		_options.sid = _sid;
		var _jprogress = jprogress_properties(_sid, _options);
		var _nid = _jprogress.nid;

		/* limpar caso atual esteja em uso */
		jprogress_clean(_nid);

		/* caso objeto DOM seja informado, ele precisa existir! */
		if(_jprogress.domid!='' && !stdlib.getdom(_jprogress.domid)){
			jprogress_clean(_nid);
			return(false);
		}

		/* exportar objeto */
		jprogress_list[_nid]=_jprogress;
		_jprogress=false;

		/* sincronizar valor */
		jprogress_sync_value(_nid);
		
		/* criar HTML */
		stdlib.set_html(jprogress_list[_nid].domid, jprogress_html(jprogress_list[_nid]));
		
		/* aplicar tamanho e estilo */
		jprogress_set_style(_nid);

		/* preenchimento automatico */
		switch(jprogress_list[_nid].loadmethod){
			case 'json':
				jprogress_remote_up(_nid);
				/*
				if(jprogress_list[_nid].wait){
					// esperar para iniciar
					jprogress_list[_nid].js_interval_wait = window.setTimeout(function(){ jprogress_startup(_nid); }, jprogress_list[_nid].wait*1000);
				}else{
					jprogress_startup(_nid);
				}
				*/
				break;
			
			case 'fake':
				// criar timeout para falsificar tempo
				var _i = jprogress_list[_nid].fake_interim*1;
				jprogress_list[_nid].js_interval_fake = window.setTimeout(function(){ jprogress_fake_it(_nid); }, _i);
				break;
			
			case 'function':
				// criar timeout para obter valor importado
				var _i = jprogress_list[_nid].js_interval_interim;
				jprogress_list[_nid].js_interval_import = window.setTimeout(function(){ jprogress_import_val(_nid); }, _i);

				break;
			default:
				// metodo estatico
				jprogress_set(_nid, jprogress_list[_nid].value)
		}
		
		/* iniciar funcao de animacao */
		switch(jprogress_list[_nid].style){
			case 'vgreen':
			case 'vblue':
			case 'vred':
			case 'vyellow':
				jprogress_list[_nid].js_interval_a = window.setTimeout(function(){ jprogress_animation(_nid); }, jprogress_list[_nid].js_timeout_a);
				break;	
		}
	
		/* funcao de criaca*/
		if('function'==typeof(jprogress_list[_nid].onload)){
			jprogress_list[_nid].onload(_nid);
			jprogress_list[_nid].onload = false;
		}

		return(_nid);
	}




	// Nota: jprogress_cleanup() e jprogress_clean() definidas em 05-jprogress_sanity.js

	// Obter objeto do componente
	function jprogress_component_get(_nid){
		if('object'==typeof(jprogress_list[_nid])) return jprogress_list[_nid];
		return false;
	}




	// função de ligar um job
	/*
	function jprogress_startup(_nid){
		
		// iniciar carregamento
		jprogress_xhr_play(_nid);

		// ativar monitor em modo interval
		jprogress_xhr_engine(true);

		// limpar intervalo de espera para iniciar
		if(jprogress_list[_nid].js_interval_xhr) window.clearInterval(jprogress_list[_nid].js_interval_xhr);
				
	}
	*/


	/* analisar valor e criar porcentagem exata */
	function jprogress_sync_value(_nid){
		
		jprogress_list[_nid].value = stdlib.toint(jprogress_list[_nid].value);
		jprogress_list[_nid].total = stdlib.toint(jprogress_list[_nid].total);
		if(jprogress_list[_nid].value<0) jprogress_list[_nid].value = 0;
		if(jprogress_list[_nid].value>jprogress_list[_nid].total) jprogress_list[_nid].value = jprogress_list[_nid].total;
		
		// calculo de porcentagem
		jprogress_list[_nid].perc = stdlib.toint(jprogress_list[_nid].value * 100 / jprogress_list[_nid].total);

		if(jprogress_list[_nid].perc==100){
			if(!jprogress_list[_nid].finished){
				// disparar evento de finalizacao
				if('function'==typeof(jprogress_list[_nid].onend)) jprogress_list[_nid].onend(_nid, jprogress_list[_nid].value, jprogress_list[_nid].total);
			}
			jprogress_list[_nid].finished = 1;
		}else{
			jprogress_list[_nid].finished = 0;
		}


	}

	/* atualizar progress bar com valor corrente */
	function jprogress_sync(_nid){

		switch(jprogress_list[_nid].style){
			case 'vgreen':
			case 'sgreen':
			case 'vblue':
			case 'sblue':
			case 'vred':
			case 'sred':
			case 'vyellow':
			case 'svyellow':
			case 'yellow':
			case 'red':
			case 'blue':
			case 'green':
			default:
			stdlib.style(jprogress_list[_nid]._fill_id, {width: jprogress_list[_nid].perc+'%'});
			break;
		
		}
		
	}

	/* determinar valor */
	function jprogress_set(xid, _value){
		var _nid = stdlib.importxid(xid);
		var _act_value = jprogress_list[_nid].value;

		/* detectar valor em porcentagem */
		if(stdlib.strpos(_value,'%')){
			_perc = stdlib.toint(_value);
			if(_perc<0)_perc=0;
			if(_perc>100)_perc=100;
			var _v = 0;
			// calcular valor de porcentagem
			if(_perc) _v = stdlib.toint(jprogress_list[_nid].total*_perc/100);
			_value = _v;
		}

		var _value = stdlib.toint(_value);
		
		jprogress_list[_nid].value = _value;
		jprogress_sync_value(_nid);
		
		// aplicar tema baseado em valor
		var _style = jprogress_get_style(_nid);
		if(_style!=jprogress_list[_nid].style){
			jprogress_list[_nid]._style = _style;
			jprogress_set_style(_nid);
		}

		// deterctar primeira alteracao
		var st = jprogress_list[_nid].started;
		if(!st){
			if('function'==typeof(jprogress_list[_nid].onini)) jprogress_list[_nid].onini(_nid, jprogress_list[_nid].value, jprogress_list[_nid].total);
		}
	
		jprogress_list[_nid].started=(jprogress_list[_nid].value?1:0);

		// detectar html improprio ao valor e corrigi-lo	
		if(jprogress_list[_nid].started!=st){
			/* criar HTML */
			stdlib.set_html(jprogress_list[_nid].domid, jprogress_html(jprogress_list[_nid]));
		}
		jprogress_sync(_nid);

		// detectar alteracao no valor
		if(_act_value!=jprogress_list[_nid].value){
			if('function'==typeof(jprogress_list[_nid].onchange)){
				jprogress_list[_nid].onchange(_nid, jprogress_list[_nid].value, jprogress_list[_nid].total);
			}
		}

		return(jprogress_list[_nid].value);
	}

	/* animacao */
	function jprogress_animation(_nid){

		/*
		switch(jprogress_list[_nid].style){
			case 'vgreen':
			case 'sgreen':
			case 'vblue':
			case 'sblue':
			case 'vred':
			case 'sred':
		*/
				// obter tamanho em pixels do bar
				var _info_dom = stdlib.getdomsize(jprogress_list[_nid].domid);
				var dom_highlight_id = stdlib.getdom(jprogress_list[_nid]._highlight_id);
				if(!dom_highlight_id) return;
				var _ww = stdlib.toint(_info_dom.width);
	
				// margem para mover animador
				var _ml_base = -100;
	
				var _ml = stdlib.toint(dom_highlight_id.style.marginLeft);
	
				if(!jprogress_list[_nid].started){
					// animacao sem valores
					_ml_base = -120;
				}
				
				if(_ml > _ww){
					_ml = _ml_base;
				}else{
					_ml += 15;
				}
				if(!_ml) _ml = 1;
	
				// alterar margin left do hitlight
				stdlib.style(jprogress_list[_nid]._highlight_id, {marginleft: _ml});
				
				if(jprogress_list[_nid].js_interval_a) clearInterval(jprogress_list[_nid].js_interval_a);
				jprogress_list[_nid].js_interval_a = window.setTimeout(function(){ jprogress_animation(_nid); }, jprogress_list[_nid].js_timeout_a);
		/*
				
			}
		*/

	}


	/* preencher com valores simulados */
	function jprogress_fake_it(_nid){
		if(!jprogress_checkup(_nid)) return;

		var _perc = jprogress_list[_nid].perc;
		var _new = _perc + jprogress_list[_nid].fake_interval;
		if(_new>100) _new = 100;

		// setar novo valor
		jprogress_set(_nid, _new+"%");

		// atingiu limite ou estagnou, parar!
		if(_perc==_new||_new==100) return;

		// reiniciar tarefa
		jprogress_list[_nid].js_interval_fake = window.setTimeout(function(){ jprogress_fake_it(_nid); }, jprogress_list[_nid].fake_interim*1);

	
	
	}

	function jprogress_import_val(_nid){
		var _err = 0;
		if(!jprogress_checkup(_nid)) _err = 1;
		if('function'!=typeof(jprogress_list[_nid].getval)){
			_err = 2;
		}
		if(_err){
			return;
		}
		var _total = jprogress_list[_nid].total;
		var _r = jprogress_list[_nid].getval(_nid, jprogress_list[_nid].value, jprogress_list[_nid].total);
		var _i = jprogress_list[_nid].js_interval_interim;
		
		_r = stdlib.toint(_r);
		
		// setar valor
		jprogress_set(_nid, _r);
		
		if(_r<_total){
			jprogress_list[_nid].js_interval_import = window.setTimeout(function(){ jprogress_import_val(_nid); }, _i);
		}
	}


	/* obter estilo pelo range */
	function jprogress_get_style(_nid){
		// valor em numero
		var _value = jprogress_list[_nid].value;
		// valor em porcentagem
		var _perc = jprogress_list[_nid].perc;
		
		var _style = jprogress_list[_nid].style;
		if(jprogress_list[_nid].range_count){
			for(var idx in jprogress_list[_nid].range_styles){
				var a = jprogress_list[_nid].range_styles[idx];
				var _min = a[0];
				var _max = a[1];
				var _s = a[2];
				if(_s==''||_min==''||_max=='') continue;
				
				var _min_math = 0;
				var _max_math = 0;
				
				// teste por porcentagem minima
				if(stdlib.strpos(_min, '%')){
					_min = stdlib.toint(_min);
					if(_perc>=_min) _min_math = 1;
				// teste de valor minimo
				}else{
					_min = stdlib.toint(_min);
					if(_value>=_min) _min_math = 1;
				}

				// teste por porcentagem maxima
				if(stdlib.strpos(_max, '%')){
					_max = stdlib.toint(_max);
					if(_perc<=_max) _max_math = 1;
				// teste de valor maximo
				}else{
					_min = stdlib.toint(_min);
					if(_value<=_max) _max_math = 1;
				}
				
				if(_min_math && _max_math) _style = _s;

			}
		}
	
		return(_style);
	}

	function jprogress_set_style(_nid){
		
		stdlib.css(jprogress_list[_nid].domid, 'jprogress jprogress_'+jprogress_list[_nid]._style);
		stdlib.style(jprogress_list[_nid].domid, {width: jprogress_list[_nid].width});
		jprogress_list[_nid].style= jprogress_list[_nid]._style;
	}



