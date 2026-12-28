// Propriedades do mapa e entrada de dados


	// Objeto do mapa com os valores padroes + configuracao do usuario
	function jheatmap_properties(_sid, _config){
		var _map = {
			// identificacao
			sid: '',					// id em texto, informado pelo usuario
			nid: 0,						// id numerico, chave em jheatmap_list
			domid: '',					// elemento que recebe o mapa (padrao: o proprio sid)

			// aparencia
			style: 'basalt',			// cores: basalt, amethyst, glass, stone, honeycomb, diagram
			type: '',					// desenho: map, heat, sweep, split, label, field, pattern ('' = o do estilo)
			frame: true,				// fundo, margem interna e cantos do estilo; false = so o conteudo
			height: 240,				// altura da colmeia: pixels, '100%' (ocupar o elemento), 'auto' (conforme as linhas) ou 0 (so titulo e legenda)
			columns: 0,					// celulas por linha, 0 = as que deixarem as celulas maiores
			cell_size: 0,				// largura da celula em pixels, 0 = automatica
			gap: -1,					// distancia entre celulas em pixels, -1 = conforme o tipo
			block: -1,					// preferir numero de colunas que feche um bloco, sem linha incompleta (-1 = o do estilo)
			align: '',					// left ou center ('' = o do estilo)

			// textos (aceitam html e $chave do jlang)
			title: '',					// titulo acima do mapa
			subtitle: '',				// complemento do titulo
			note: '',					// rodape, a esquerda
			note_right: '',				// rodape, a direita

			// categorias: {numero: {label, color, hollow, solid, mark, slow, legend}}, ver jheatmap_kind()
			kinds: false,
			legend: 'columns',			// columns, inline (a primeira em destaque), bar (faixa) ou none
			legend_format: false,		// function(_kind, _share, _percent) => texto do valor
			shares: false,				// valor de cada categoria {numero: valor}; false = contar as celulas

			// dados
			loadmethod: 'static',		// static: usa os dados abaixo / json: busca em .url (motor cm_*)
			cells: false,				// lista de {kind, value, rate, ...}; o resto chega aos eventos
			kind: [],					// ou uma lista por medida
			value: [],
			rate: [],
			count: 0,					// quantidade de celulas, 0 = conforme os dados

			// brilho
			opacity: false,				// [parada, muito usada], false = conforme o tipo
			value_scale: 8,				// tipo map: intensidade em que a celula passa da metade do brilho
			value_max: 0,				// > 0: brilho proporcional, maximo neste valor (use 100 para porcentagem)
			decay: 0.85,				// jheatmap_hit: quanto da intensidade resta a cada segundo

			// tipo heat
			heat_range: false,			// [min, max] de atividade; false = compara as celulas entre si
			sparks: true,				// faiscas, na frequencia medida de cada celula
			ripples: true,				// ondas em volta das mais ativas
			glow: true,					// halo nas mais ativas

			// tipo sweep
			sweep: false,				// {active: leitura em andamento, speed: ritmo (25 lento, 800 rapido), band: linhas acesas}

			// tipo field
			band_time: 40,				// segundos para a faixa de luz atravessar o campo
			flares: true,				// colunas que acendem e esfriam sozinhas
			emblem: false,				// sete celulas em destaque no centro, a do meio em brasa

			// tipo pattern
			lights: 8,					// celulas acesas na malha
			cluster: true,				// grupo de celulas grandes no canto superior direito

			// eventos: function(_nid, _index, _cell)
			oncellclick: false,			// clique em uma celula
			onmouseover: false,			// mouse entrou na celula
			onmouseout: false,			// mouse saiu da celula
			ontip: false,				// texto da dica da celula; sem ele, usa .title ou .label da celula
			onload: false				// mapa construido: function(_nid)
		};

		jheatmap_import(_map, _config);

		_map.sid = _sid;
		_map.nid = stdlib.importxid(_sid);
		if('string'!=typeof(_map.domid) || _map.domid=='') _map.domid = _sid;

		// ids dos elementos html
		_map._dom = 'jheatmap_' + _map.nid;

		// uso interno
		_map._key = '';				// medidas do ultimo desenho: igual = nao redesenhar
		_map._grid = false;			// colunas, linhas e centro de cada celula
		_map._ctx = false;			// contexto do canvas de animacao
		_map._raf = 0;				// quadro agendado
		_map._heat = [];			// calor atual de cada celula
		_map._spark = [];			// brilho da faisca de cada celula
		_map._ripples = [];			// ondas em andamento
		_map._hits = false;			// acontecimentos ainda nao somados (jheatmap_hit)
		_map._waiting = (_map.loadmethod=='json');

		jheatmap_normalize(_map, _config || {});
		_map._sweep_position = 0;
		jheatmap_import_data(_map, _config || {});
		return _map;
	}

	// Copiar propriedades de _source para _target
	function jheatmap_import(_target, _source){
		if(!_source || 'object'!=typeof(_source)) return;
		for(var _name in _source) _target[_name] = _source[_name];
	}

	// Corrigir valores informados pelo usuario. _config: somente o que ele informou agora
	function jheatmap_normalize(_map, _config){
		if(!jheatmap_global.styles[_map.style]) _map.style = 'basalt';
		var _style = jheatmap_global.styles[_map.style];

		// trocar so o estilo leva junto o tipo e o alinhamento que nao foram escolhidos
		if('undefined'!=typeof(_config.type)) _map._own_type = !!jheatmap_global.types[_config.type];
		if('undefined'!=typeof(_config.align)) _map._own_align = (_config.align=='left' || _config.align=='center');
		if(!_map._own_type) _map.type = _style.type;
		if(!_map._own_align) _map.align = _style.align;
		if('undefined'!=typeof(_config.block)) _map._own_block = (_config.block!==-1);
		if(!_map._own_block) _map.block = _style.block;

		if(_map.loadmethod!='json') _map.loadmethod = 'static';
		if(_map.height!='auto' && _map.height!='100%') _map.height = Math.max(0, stdlib.toint(_map.height));
		_map.columns = Math.max(0, stdlib.toint(_map.columns));
		_map.cell_size = Math.max(0, stdlib.tofloat(_map.cell_size));
		_map.gap = ('number'==typeof(_map.gap) ? _map.gap : -1);
		_map.value_scale = stdlib.tofloat(_map.value_scale) || 8;
		_map.decay = Math.min(1, Math.max(0, stdlib.tofloat(_map.decay)));

		_map.title = jlang_detect(_map.title);
		_map.subtitle = jlang_detect(_map.subtitle);
	}

	// Categoria com valores padroes do estilo
	function jheatmap_kind(_map, _number){
		var _style = jheatmap_global.styles[_map.style];
		var _kind = {
			label: '',				// nome na legenda; vazio = fora da legenda
			color: '',				// cor css, padrao: a do estilo (--jheatmap-k0 a k3)
			hollow: -1,				// vazada: fundo escuro com contorno
			solid: false,			// cor sempre cheia, sem depender da intensidade (situacoes: fora do ar, bloqueado)
			mark: -1,				// contorno de destaque quando houver atividade (rate > 0)
			slow: -1,				// tipo sweep: a leitura passa devagar por ela (padrao: 2 em diante)
			legend: true			// aparece na legenda?
		};
		if(_map.kinds && 'object'==typeof(_map.kinds)) jheatmap_import(_kind, _map.kinds[_number]);
		// cor escolhida pelo usuario: preencher, em vez de desenhar vazada
		if(_kind.hollow===-1) _kind.hollow = (_kind.color || _kind.solid ? false : !!_style.hollow[_number]);
		if(_kind.mark===-1) _kind.mark = !!_style.mark[_number];
		if(_kind.slow===-1) _kind.slow = (_number >= 2);
		_kind.label = jlang_detect(_kind.label);
		return _kind;
	}

	// Receber dados: configuracao, jheatmap_set() ou resposta remota
	function jheatmap_import_data(_map, _data){
		var _names = ['kind', 'value', 'rate'];
		var _count = 0;				// celulas recebidas agora

		// lista de objetos (ou a propria _data, quando e' um array)
		var _cells = (Array.isArray(_data) ? _data : _data.cells);
		if(_cells && 'object'==typeof(_cells)){
			_map.cells = [];
			_map.kind = []; _map.value = []; _map.rate = [];
			for(var _i in _cells){
				var _cell = (_cells[_i] && 'object'==typeof(_cells[_i]) ? _cells[_i] : {});
				_map.cells.push(_cell);
				_map.kind.push(jheatmap_sanity_kind('undefined'==typeof(_cell.kind) ? 0 : _cell.kind));
				_map.value.push(jheatmap_sanity_number(_cell.value));
				_map.rate.push(jheatmap_sanity_number(_cell.rate));
				if('undefined'!=typeof(_cell.rate)) _map._has_rate = true;
			}
			_count = _map.cells.length;
		}

		// uma lista por medida
		for(var _n=0; _n<_names.length; _n++){
			var _list = jheatmap_sanity_list(_data[_names[_n]]);
			if(!_list) continue;
			_map[_names[_n]] = _list.map(_n ? jheatmap_sanity_number : jheatmap_sanity_kind);
			_count = Math.max(_count, _list.length);
			if(_names[_n]=='rate') _map._has_rate = true;
		}

		// sem dados novos, .count define quantas celulas existem e os dados atuais permanecem
		_map.count = Math.max(_count, stdlib.toint('undefined'==typeof(_data.count) ? 0 : _data.count)) || _map.count;
		if(!_map.count && _map.type=='split') _map.count = jheatmap_global.cells;

		// completar as medidas que faltarem
		for(var _i=0; _i<_map.count; _i++){
			if('undefined'==typeof(_map.kind[_i])) _map.kind[_i] = 0;
			if('undefined'==typeof(_map.value[_i])) _map.value[_i] = 0;
			if('undefined'==typeof(_map.rate[_i])) _map.rate[_i] = 0;
		}
		for(var _n=0; _n<_names.length; _n++) _map[_names[_n]].length = _map.count;

		if('undefined'!=typeof(_data.shares)) _map.shares = _data.shares;
		if('undefined'!=typeof(_data.note)) _map.note = _data.note;
		if('undefined'!=typeof(_data.note_right)) _map.note_right = _data.note_right;
		if('undefined'!=typeof(_data.sweep) || !_map._sweep){
			var _sweep = {active: true, speed: 60, band: 1};
			jheatmap_import(_sweep, _map._sweep);
			jheatmap_import(_sweep, _data.sweep);
			_map._sweep = _sweep;
		}
		jheatmap_heat_scale(_map);
	}
