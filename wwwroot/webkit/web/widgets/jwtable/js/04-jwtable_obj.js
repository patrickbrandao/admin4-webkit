

/* manipulacão de objetos do tipo jwtable */
	function jwtable_properties(_sid, _config){
		var _jwtable_obj = {
	
		/* --------------------------------- PROPRIEDADES --------------------------------- */
			/* identificacao da janela */
			sid: '',						/* identificador de jwtable - string */
			nid: 0,						/* identificador numerico do wtable - numerico */
	
			/* metodo de carregamento */
			domid: false,				/* nome id da tag que receberá todo o obojeto wtable */
	
			/*
				estilo da tab, aparencia
				blue		estilo azul
				red			estilo vermelho
				green		estilo verde
			*/
			style: 'blue',
	
			// apenas modo leitura?
			readonly: false,

			// usar feriado?
			holiday: false,

			// valor, sequencia de caracteres armazenados no lado servidor que representam os horarios ativos
			value: '',

			// partes estrela, sol e lua
			// controle de true/false para marcar geral ou desmarcar geral
			// as areas afetadas pelas partes
			// Indice do array: 0=estrela, 1=sol, 2=lua
			// 0=desmarcado, precisa marcar e mudar para 1
			// 1=marcado, precisar desmarcar e mudar para 0
			parts: {},

			// Controle de colunas de horas para marcar
			// o horario em todos os dias
			// 0=desmarcado, precisa marcar e mudar para 1
			// 1=marcado, precisar desmarcar e mudar para 0
			// chaves de 0 a 23
			hours: {},

			// Controle de linhas para marcar
			// marca os horarios no dia inteiro
			// 0=desmarcado, precisa marcar e mudar para 1
			// 1=marcado, precisar desmarcar e mudar para 0
			// chaves de 0 a 8, sendo 0 a 7 dias da semana e 8 feriado
			wdays: {},
	
			/* captura de eventos do wtable */
			onload: false,			/* funcao a ser executada quando o componente for carregado */
			ondblclick: false,		/* funcao a ser executada quando uma celula receber duplo clique */
			onclick: false,			/* funcao a ser executada quando uma celula receber duplo clique */
			onchange: false,		/* funcao a ser executada quando houver mudança de celula */
			onselect: false,		/* funcao a ser executada quando uma celula for oficialmente selecionada */
			ondeselect: false		/* funcao a ser executada quando uma celula for oficialmente deselecionada */
		};
		
		/* importar propriedades do parametro */
		if('object'==typeof(_config))
			for(var _kx in _config)
				_jwtable_obj[_kx]=_config[_kx];

		/* ============================================================================= */

		/* usar sid como dom padrao */
		_jwtable_obj.sid = _sid;
		if(!_jwtable_obj.domid) _jwtable_obj.domid = _sid;

		/* gerar id */
		_jwtable_obj.nid = stdlib.str2number(_sid);

		// modo leitura em boleano
		_jwtable_obj.readonly = (_jwtable_obj.readonly?true:false);
		_jwtable_obj.holiday = (_jwtable_obj.holiday?true:false);

		// etilo
		switch(_jwtable_obj.style){
			case 'red': break;
			case 'green': break;
			default: _jwtable_obj.style = 'blue';
		}

		// variaveis de controle interno
		_jwtable_obj._pressed = false;
		
		/* status de estrela, sol e lua */
		_jwtable_obj.parts = {0:0, 1:0, 2:0};

		// chaves de 0 a 23 para controle de horas
		_jwtable_obj.hours = {};
		for(var w=0; w < 24; w++) _jwtable_obj.hours[w] = 0;

		// chaves de dias da semana
		_jwtable_obj.wdays = {0:0, 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0};

		// controle de marcacao
		_jwtable_obj._overmark = false;

		/* dados de chaves marcadas

			1 byte por hora, de 00 a 00:59, 01:00 a 01:59, até 23:00 a 23:59

			sunday: 000000001111111111000000 - 08:00 as 16:59

		*/
		
		// preencher de 0 a 7 (8 elementos, 7 de domingo a sabado e 1 feriado)
		_jwtable_obj._data = {};

		// preencher linhas (domingo a feriado)
		for(var w=0; w < 8; w++){

			_jwtable_obj._data[w] = {};
			for(var k=0; k < 24; k++) _jwtable_obj._data[w][k]=0;
		}
	
		return(_jwtable_obj);
	}























