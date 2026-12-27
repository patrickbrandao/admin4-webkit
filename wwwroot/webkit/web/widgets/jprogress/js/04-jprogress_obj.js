/* objetos da biblioteca jprogress */

/* manipulacão de objetos do tipo jprogress */
	function jprogress_properties(_sid, _config){
		var _pgr = {

	/* --------------------------------- PROPRIEDADES --------------------------------- */
		/* identificacao da janela */
		nid: 0,						/* identificador da janela - numerico */
		sid: '',						/* identificador de janela - string */
		domid: '',						/* preenche o DOM com esse id caso ele seja especificado e exista */
		dom_err_abort: 1,				/* abortar e destruir este jprogress caso DOM inexistente? */

		/* tipo de conteudo a obter remotamente */
		loadmethod: '',					/* opcoes:
											(function): funcao que retornara o valor, interval definira a constancia da chamada
											static: aguarda numero como retorno
											fake: simula carregamento falso com intervalo para atingir 100%
											json: aguarda objeto JSON contendo chave total e value
										*/
		getval: false,				/* funcao de consulta quando loadmethod=function/fnc */
		js_interval_interim: 1000,	/* tempo de busca do valor armazenado internamente */
		js_interval_import: 0,		/* timer javascript para importacao de valor */
		
		/* parametros para falsificar loading */
		fake_time: 5,				/* tempo calculado entre 0 e 100% */
		fake_interval: 5,			/* valor incrementado a cada adição no loading */
		fake_interim: 50,			/* interno: milisegundos entre adições */

		/* estilo
			sblue: azul pequeno animado
			sred: vermelho pequeno animado

			vblue: azul animado
			vgreen: verde animado

			vyellow: amarelo escuro

			red: vermelho pequeno
			blue: azul pequeno
			green: verde
			yellow: amarelo escuro

		*/
		style: 'sblue',
		_style: '',
		
		/* estilo baseado no valor
			premite alterar o estilo baseado no valor
			caso o valor nao esteja no range, usa-se o estilo padrao
			
			formato de configuracao:
			objeto onde cada elemento é um array de 3 partes contendo o range e o estilo aplicado
			.range_styles: [
				[0, 50, 'green'],
				[51,70, 'blue'],
				[71,100,'red']
			],
			
			contador de ranges cadastrados
			.range_count: 0
		
			._style conterá o estilo aplicado atualmente
		*/
		range_styles: false,
		range_count: false,
		
		
		/* dimensao */
		width: "400",
		heith: "30",

		/* valores para montagem do progress bar */
		started: 0,					/* inicializado? */
		finished: 0,					/* finalizado? */
		total: 100,					/* valor total */
		value: 0,						/* valor corrente */
		perc: 0,						/* valor percentual */
		
		/* o conteudo será convertido de acordo com o tipo de 'loadmethod' em: */
		json: false,					/* objeto JSON */
		timestamp: 0,					/* timestamp da data/hora do servidor */

		/* eventos locais */
		onload: false,					/* funcao quando o progress estiver pronto para uso */
		onini: false,					/* funcao quando primeiro valor for obtido */
		onend: false,					/* funcao quando atingir 100% */
		onchange: false,				/* funcao quando novo valor for obtido */

		/* eventos remotos */
		onreply: false,					/* funcao apos receber retorno do conteudo remoto com sucesso */
		onerror: false,				/* erro no XHR */
		ontimeout: false,				/* funcao a executar quando o servidor remoto nao responder */
		onerror: false,					/* funcao a executar quando houver erro na requisicao */
		onstatuschange: false,			/* funcao a executar quando o status do objeto xhr mudar */
		onchange: false					/* funcao executada sempre que o valor for alterado */
		};

		/* importar propriedades do parametro */
		if('object'==typeof(_config)) for(var _kx in _config) _pgr[_kx]=_config[_kx];
	

		// identificador de objeto
		_pgr.sid = _sid;
		_pgr.nid = stdlib.str2number(_pgr.sid);

		// dom sem espacoes
		if(_pgr.domid=='') _pgr.domid = _pgr.sid;

		/* intervalo de animacao */
		_pgr.js_interval_a = 0;
		_pgr.js_timeout_a = 60;

		/* ids internos */
		_pgr._bgl_id = _pgr.domid+'_leftbg';
		_pgr._fill_id = _pgr.domid+'_fill';
		_pgr._highlight_id = _pgr.domid+'_highlight';

		// analise previa de valores
		_pgr.total = stdlib.tofloat(_pgr.total);
		_pgr.value = stdlib.tofloat(_pgr.value);
		if(_pgr.value>_pgr.total) _pgr.value = _pgr.total;
		if(_pgr.value<0)_pgr.value=0;

		// tipo fake - criticar valores
		_pgr.fake_time = stdlib.tofloat(_pgr.fake_time);
		if(_pgr.fake_time<1) _pgr.fake_time = 3;

		_pgr.fake_interval = stdlib.tofloat(_pgr.fake_interval);
		if(!_pgr.fake_interval) _pgr.fake_interval = 5;
		
		// agendador de settimeout
		_pgr.js_interval_fake = 0;
		if(_pgr.fake_time>2)_pgr.fake_time--;
		// calcular interim entre inserções
		_pgr.fake_interim = ((_pgr.fake_time*1000)/100*_pgr.fake_interval);

		_pgr.perc = stdlib.tofloat(_pgr.value * 100 / _pgr.total);

		// estilo atual
		_pgr._style = _pgr.style;
		// contar estilos de range
		_pgr.range_count = stdlib.objcount(_pgr.range_styles);

		_pgr.loadmethod = stdlib.trim(_pgr.loadmethod);
		_pgr.loadmethod = stdlib.strtolower(_pgr.loadmethod);
		switch(_pgr.loadmethod){
			case 'xhr':
			case 'j':
			case 'json':
			case 'remote':
				_pgr.interval = stdlib.tofloat(_pgr.interval);
				if(_pgr.url!=''){
					_pgr.loadmethod = 'json';
				}else{
					_pgr.loadmethod = 'static';
				}
				break;
			case 'fnc':
			case 'function':
			case 'func':
			case 'proc':
				_pgr.loadmethod = 'function';
				// [BUG-13/BUG-39] validacao do intervalo
				// ANTES: usava is_float(), que exige "digito(s).digito(s)" - um
				//        INTEIRO nao passa. Entao {loadmethod:'function',
				//        interval:5}, a forma natural de escrever "a cada 5
				//        segundos", era silenciosamente reduzido para 1 segundo
				//        e o widget consultava 5x mais que o pedido; so
				//        intervalos fracionarios sobreviviam.
				// AGORA: is_number() (funcao nova do stdlib) aceita qualquer
				//        numero - inteiro, decimal, com sinal - e a guarda
				//        rejeita apenas valores nao numericos ou <= 0.
				if(!stdlib.is_number(_pgr.interval) || _pgr.interval <= 0) _pgr.interval = 1;
				_pgr.js_interval_interim = _pgr.interval * 1000;
				break;
			case 'fake':
			case 'f':
			case 'fak':
				_pgr.loadmethod = 'fake';
				break;
			default:
				_pgr.loadmethod = 'static';
		}
		if(_pgr.loadmethod=='function' && 'function'!=typeof(_pgr.getval)) _pgr.loadmethod = 'static';
		if(_pgr.loadmethod=='function') if(!_pgr.interval) _pgr.interval = 1;

		return(_pgr);
	}


