/*

	Crontab nomeado


*/
	cron_list = {};

	// propriedades do crontab
	function cron_properties(_sid, _input){
		var loc_tasks = {};

		var _ucron = {
			sid: '',
			nid: 0,
			
			domid: '',		// id do elemento html para ancorar o agendador
			
			limit: 0,		// limit de execucoes
			count: 0,		// contador de execucoes
			
			tasks: {},		// array de tarefas, chaves numericas sao executadas na frequencia dos segundos, tarefas nomeadas sao invocadas
			tcounters: {},		// array com contador de numeros nas tasks, sempre que o contado de cada task atinge o numero da task, ele e' zerado
							// e a tarefa e' executada
							// exemplo:
							// tasks: { 50: ... }
							// tcounters: { 50: 0 }
							// o tcounters[50] e' incrementado ate atingir 50, entao a task 50 sera' executada
							//
			tcount: 0,		// numero de tarefas em tasks
			
			status: 1,		// cron ativo? 1=sim, 0=nao, 2=em pause
			frequency: 1,	// intervalo entre verificacoes
			
			// eventos
			onstart: false,		// disparar quando o cronometro iniciar (antes do primeiro evento)
			onpause: false,		// disparar quando o cronometro receber ordem de pause
			onstop: false,		// disparar quando o cronometro parar (por limit atingido ou instrucao de parar)
			ondestroy: false,	// disparar quando o cronometro for destruido (antes de ser de fato apagado)
			
			
			_settimeout: 0,		// id interno da funcao window.setTimeout()
			_setinterval: 0,	// id interno da funcao window.setInterval()
			
			exec: false,		// funcao executada toda vez que o cron e' invocado
			
			_fncstr: '',		// funcao de auto-invocacao do cron_call em string
			_fnc: false			// funcao de auto-invocacao do cron_call(_nid)
		};

		/* importar propriedades do parametro */
		if('object'==typeof(_input))
			for(var _wx in _input)
				_ucron[_wx]=_input[_wx];
			//-
		//-

		// usar sid como dom padrao
		_ucron.sid = _sid;

		// gerar id
		_ucron.nid = stdlib.str2number(_sid);

		// frequencia de verificacao
		if(_ucron.frequency < 1) _ucron.frequency = 1;

		// sanatizar tarefas
		_ucron.tcounters = {};
		_ucron.tcount = 0;
		if('object' != typeof(_ucron.tasks)) _ucron.tasks = {};
		for(var _k in _ucron.tasks){
			var _tof = typeof(_ucron.tasks[_k]);
			var _fnc = _ucron.tasks[_k];
			if(_tof=='function'){
				// declarado como funcao, otimo!
				loc_tasks[_k] = _fnc;
				_ucron.tcounters[_k] = 0;
				_ucron.tcount++;
				continue;
			}
			if(_tof=='string'){
				var _err;

				// transformar string em funcao
				_fnc = false;
				try { _fnc = eval('('+_ucron.tasks[_k]+')'); } catch(_err){ continue; }
				
				// nao virou funcao
				if('function' != typeof(_fnc)) continue;
				
				// ufa, funcionou
				_ucron.tcount++;
				loc_tasks[_k] = _fnc;
				_ucron.tcounters[_k] = 0;
			}
		}
		_ucron.tasks = (loc_tasks);
		
		// limites
		_ucron.limit = stdlib.toint(_ucron.limit);
		_ucron.count = stdlib.toint(_ucron.count);

		return(_ucron);
	}

	// limpar e destruir agendador
	function cron_clean(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		if( 'object' == typeof(cron_list[_nid]) ){
			// desativar agendador
			cron_list[_nid].status = 0;
			cron_list[_nid].frequency = 0;

			// destruir funcoes
			for(var _k in cron_list[_nid].tasks){
				cron_list[_nid].tasks[_k] = false;
			}
			cron_list[_nid].tasks = false;

			// desativar chamadas
			if(cron_list[_nid]._setinterval) window.clearInterval(cron_list[_nid]._setinterval);		
			if(cron_list[_nid]._settimeout) window.clearTimeout(cron_list[_nid]._settimeout);
		
			// apagar slot
			cron_list[_nid] = false;
		}

	}

	// criar crontab
	function cron(_usid, _input_config){

		/* importar objeto: propriedades */
		var _properties = cron_properties(_usid, _input_config);
		var _nid = _properties.nid;

		// limpar slot caso atual esteja em uso
		cron_clean(_nid);

		// exportar objeto
		cron_list[_nid]=(_properties); _properties = false;

		// criar funcao de loop
		cron_list[_nid]._fncstr = '(function(){ cron_call('+_nid+'); })';
		cron_list[_nid]._fnc = eval(cron_list[_nid]._fncstr);

		// start
		cron_event(_nid, 'onstart');

		cron_call(_nid);

		return(_nid);
	}

	// executar evento
	function cron_event(_nid, _evname){
		if('object'==typeof(cron_list[_nid])) if('function'==typeof(cron_list[_nid][_evname])){
			// backup da funcao para impedir loops esquisitos
			var _bck = cron_list[_nid][_evname];
			cron_list[_nid][_evname] = false;
			_bck(_nid);
			cron_list[_nid][_evname] = (_bck);
		}
	}

	// chamada de conferencia periodica
	function cron_call(_nid){
		if('object'==typeof(cron_list[_nid])){

			// ancorado?
			if( cron_list[_nid].domid != '' && !stdlib.getdom(cron_list[_nid].domid) ){
				cron_event(_nid, 'onstop');
				cron_event(_nid, 'ondestroy');
				// ancora se foi, afundar o navio
				cron_clean(_nid);
				return false;	
			}
			
			// limite de execucoes atingido?
			cron_list[_nid].count++;
			if(cron_list[_nid].limit && cron_list[_nid].count > cron_list[_nid].limit){
				// limite atingido, parar
				cron_event(_nid, 'onstop');
				return false;
			}
		

			// fazer tarefas
			cron_event(_nid, 'exec');
			//if('function'==typeof(cron_list[_nid].exec)) cron_list[_nid].exec(_nid);

			// tarefas cronometradas
			if(cron_list[_nid].tcount){
				for(var _counter_idx in cron_list[_nid].tcounters){
					var _count = 0;
					var _fnc = cron_list[_nid].tasks[_counter_idx];
					
					// nao ha funcao, ignorar
					if('function'!=typeof(_fnc)) continue;
					
					// incrementar contador
					cron_list[_nid].tcounters[_counter_idx]++;
					
					if(cron_list[_nid].tcounters[_counter_idx] >= _counter_idx){
						// essa tarefa atingiu o desejado
						var _fnc = cron_list[_nid].tasks[_counter_idx];
						var _ret = true;
						
						// reiniciar contador
						cron_list[_nid].tcounters[_counter_idx] = 0;

						// analise de retorno
						if('undefined'==typeof(_ret)) _ret = true;
						if(!_ret) 
							// a funcao retornou false, se apagar
							cron_list[_nid].tasks[_counter_idx] = false;
						//-
					} // if 
				} // for
			} // if tcount

			// re-invocar
			if(cron_list[_nid]._settimeout) window.clearTimeout(_nid);
			cron_list[_nid]._settimeout = window.setTimeout(cron_list[_nid]._fnc, cron_list[_nid].frequency*1000);

		} // if object
		return true;
	}


