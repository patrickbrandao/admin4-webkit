
// propriedades padrao
function jgauge_properties(_sid, _options){
	var _nid;
	var _gau = {

		nid: 0,		// id
		sid: '',		// nome id
		domid: '',	// dom alvo
		
		// tipo de medicao de gauge
		// - vgauge		- medidor vertical singular (count travado em 1)
		//
		// - hgauge		- medidor horizontal singular (count travado em 1)
		//
		// - multicore	- medidor vertical composto para monitoramento de CPU, count determinara numero de nucleos, width determina largura
		//					limite a usar
		//
		type: 'vgauge',
		
		// estilo
		// - xmim		- estilo para fundos escuros
		style: 'xmim',
	
	
		// dimencionamento	
		width: 500,	// largura maxima a ocupar com medidores
		height: 300,	// altura maxima a ocupar com medirores
		
		// valores medidos
		total: 100,
		value: 0,
	
		// sinaliza se a medida ser representada pelo valor ou pela sua porcentagem respectiva
		perc: true,
		
		// mostrar valor?
		show_value: true,
		
		// cores HTML/CSS, RGB ou RGBA padrao html
		color: {
			border: '#F33',					// cor da borda
			fill: '#F00',					// cor de preenchimento
			empty: 'transparent',			// cor de area livre
			label: '#888'					// cor para label
		},
	
		count: 0,		// numero de medidores, proprieda que determina o numero de sub-medidores
	
		// eventos
		// - quais ?



		// metodo de carregamento
		// - json
		// - static
		loadmethod: 'static'
	};
	
	// copiar propriedades do usuario
	if('object'==typeof(_options))
		for(var _kx in _options)
			_gau[_kx]=(_options[_kx]);


	// criticas
	if('string'!=typeof(_gau.domid) || _gau.domid=='') _gau.domid = _sid;
	_gau.nid = stdlib.str2number(_sid);
	_nid = (_gau.nid);


	// estilos permitidos
	switch(_gau.xmim){
		case 'xmim': break;
		default:
			_gau.style = 'xmim';
	}

	// ids de dom's auxiliares
	_gau._main_id = 'jgauge_m'+_nid;
	_gau._fill_id = 'jgauge_f'+_nid;
	_gau._empty_id = 'jgauge_e'+_nid;
	_gau._avg_id = 'jgauge_a'+_nid;
	_gau._label_id = 'jgauge_l'+_nid;

	// medidas atualizadas em tempo de execucao
	_gau._pc = 0;			// porcentagem do .value em relacao a .total
	_gau._avg = 0;			// medida calculada pelos ultimos ._avg_size armazenados em ._last
	_gau._avg_size = 10;	// numero de valores antigos armazenados
	_gau._last = {};		// elementros antigos

	for(var _i=0;_i<_gau._avg_size; _i++) _gau._last[_i] = false;

	return(_gau);
}












