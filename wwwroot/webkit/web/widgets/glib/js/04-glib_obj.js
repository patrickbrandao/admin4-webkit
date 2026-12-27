
/*
	variaveis globais e objetos

*/


function glib_properties(_sid, _config){

		var _gobj = {
		/* --------------------------------- PROPRIEDADES --------------------------------- */
			/* identificacao da janela */
			nid: 0,							/* identificador do grafico - numerico */
			sid: '',						/* identificador do grafico - string */
			domid: '',						/* preenche o DOM com esse id caso ele seja especificado e exista */

			// dimensoes principais do grafico
			width: 400,
			height: 200,

			frame: false,					// estilo a ser aplicado livremente no css do span que faz o quadro envolta do svg

			// propriedades de construcao do grafico
			chart: false,					

			// tipo de dados
			from: 'sdata',					// sdata: series e suas variaveis=valores, gdata: variaveis e seus valores (singular)

			// series:
			series_count: 0,				// numero de series
			series: {},						// nomes das series em chaves numericas sequenciais
			series_text: false,				// textos a serem usados para traduzir o nome das series

			// categorias das series
			categories: false,				// categorias ordenadas por ocorrencia, as chaves sao numericas sequenciais e os valores
			categories_count: 0,			// numero de categorias coletadas
			cats: false,					// categorias como chaves, os valores sao o numero de ordem na lista de declaracao nos dados originais
			categories_text: false,			// textos a serem usados para traduzir o nome das categorias nas legendas de base
			cats_x: false,					// registro de posicao X de cada categoria

			// controle de valores
			min_value: false,				// valor minimo fixo
			max_value: false,				// valor maximo fixo
			hlines: 6,						// numero de linhas horizontais em que os valores serao visualmente divididos na escala

			// tipo do grafico
			type: '',						// tipos: line, bar, pie, chart, piramid, radar
			
			/* stilo: ? */
			style: '',
			
			// numero da paleta
			
	
			/* eventos locais */
			onload: false,					/* funcao quando o mainmenu estiver pronto para uso */
	
			/* eventos */
			onclick: false,				/* quando qualquer menu for clicado, posterior ao onclick do item */
	
			// metodo de carregamento
			// - static - propriedade .menu pre-definida
			// - json - invoca motor para obter conteudo remotamente
			loadmethod: 'static',
			
			gdata: false,				/* dados para preenchimento do grafico em serie unica - DEPRECATED */
			sdata: false				/* dados para preenchimento do grafico em series separadas */
		};

		/* importar propriedades do parametro */
		if('object'==typeof(_config)) for(var _kx in _config) _gobj[_kx]=_config[_kx];

		/* identificador de objeto */
		_gobj.sid = _sid;
		_gobj.nid = stdlib.str2number(_sid);

		/* dom sem espacoes */
		if('string'!=typeof(_gobj.domid) || _gobj.domid=='') _gobj.domid = _gobj.sid;

		// estilo do frame
		if('object'!=typeof(_gobj.frame)) _gobj.frame = {};
		if('undefined'==typeof(_gobj.frame.width)) _gobj.frame.width = _gobj.width;
		if('undefined'==typeof(_gobj.frame.height)) _gobj.frame.height = _gobj.height;

		// ids internos
		_gobj.base_id = 'glib_'+_gobj.nid+'_';
		_gobj.frame_id = _gobj.base_id+'frame';
		_gobj.svg_id = _gobj.base_id+'svg';

		if(_gobj.loadmethod!='json') _gobj.loadmethod = 'static';

		// padronizar propriedades do grafico
		_gobj.chart = glib_chart_properties(_gobj.chart);

		// controle de desenho, valores de cada item: {enable: ativar?, width/height: dimensoes, x/y: posicoes}
		_gobj.metric = {
			caption: {enable: 0, width: 0, height: 0, x:0, y:0 },		// quadro com titulo e subtitulo
			work: {enable: 0, width: 0, height: 0, x:0, y:0 },			// quadro de trabalho
			legend: {enable: 0, width: 0, height: 0, x:0, y:0 },		// quadro da legenda
			draw: {enable: 1, width: 0, height: 0, x:0, y:0 },			// quadro de trabalho permitido para desenho e representacao
		};
		
		// partes html
		_gobj.html = {
			// header reservado ZERO
			0: '',
			
			// work
			10: '',
			
			// gridleft
			20: '',
			
			// textleft
			30: '',
			
			// gridright
			40: '',
			
			// textright
			50: '',
			
			// gridbase
			60: '',
			
			// textbase
			70: '',
			
			// spacearea
			80: '',
			
			// legend
			90: '',
			
			// categorias
			100: '',
			
			// series
			110: ''
		};

		return _gobj;
}



function glib_chart_properties(_chart){
	
	var _stdchart = {

		// fonte

		// fontes e cores gerais
		basefontcolor: '#333333',						// cor padrao das letras dentro do grafico, afeta o titulo e sub-titulo
		basefont: "Helvetica Neue,Arial",

		// titulos
		caption: "Chart",								// titulo visivel do grafico
		subcaption: "",									// sub-titulo, aparece abaixo do titulo em letra menor
		description: "",								// descricao do svg

		// estilo do titulo
		captionpadding: 0,								// espaco de distancia acima e abaixo do titulo

		captionfontsize: 14,
		captionfont: "Verdana, sans",	
		captionfontbold: 1,

		subcaptionfont: "Verdana, sans",
		subcaptionfontsize: 11,
		subcaptionfontbold: 0,
		subcaptionpadding: 0,							// espaco de distancia acima e abaixo do subtitulo

		// controle de cores
		palettecolors: false,							// paleta de cores, false faz com que auto-preencha com codigo da paleta
		palette: 0,										// codigo da paleta, numero da lista de cores pre-cadastradas de paleta

		// legenda do grafico
		legendwidth: 0,									// largura de cada item da legenda, quando zero calcula pelo maior label na legenda+10
		legendpadding: 0,								// distancia entre itens de legenda, espaco entre eles
		legendbordercolor: "#6E98AA",					// cor da borda da legenda
		legendshadow: 0,								// sobra na legenda ?
		legendborderalpha: 30,							// alpha da borda da legenda
		legendbgcolor: "#CCCCCC",						// cor de fundo da legenda
		legendbgalpha: 20,								// alpha do fundo da legenda
		legendnumcolumns: 3,							// numero de itens de legenda por linha
		showlegend: 1,									// exibir legenda?
		legendborder: 0,								// largura da borda da legenda
		legendposition: "bottom",						// posicao do quadro da legenda em relacao ao quadro de trabalho
		
		legendiconscale: 1.5,							// tamanho do icone que representa o traco/linha na legenda em relacao a ele no grafico



		// ancoras: formas dentro da area de trabalho que marcar o local de representacao do valor
		// 			como bolinhas e triangulos no meio das linhas, para graficos CHART tipo LINE
		showanchors: 0,							// ativar ancoras?
		anchorbgcolor: "008ee4",				
		anchorborderthickness: 0,
		anchorradius: 4,
		anchorbordercolor: "FFFFFF",
		anchorborderthickness: 2,
		anchorsides: 3,
		anchorradius: 5,
		anchorradius: 2,
		anchoralpha: 0,


		// quadro de grafico - canvas=espaco de trabalho do grafico
		canvasbordercolor: '',							// cor de borda do quadrao
		canvasborderthickness: 1,						// largura da linha da borda do frame
		canvasbgalpha: 0,								// alpha do frame
		showcanvasborder: 0,							// ativar borda do canvas?
	

		canvasbgcolor: '#00ff00',							// cor de fundo da area de trabalho
		canvasbasecolor: "",							// cor para desenhar a base de concreto para graficos em 3d de colunas e linhas
		showcanvasbg: 0,								// construir fundo da canvas?
		showcanvasbase: 0,								// construir base de concreto?
		canvasborderalpha: 0,							// alpha da borda do quadro de trabalho

		// padding dentro do quadro de trabalho para afastar as linhas e colunas de comecarem na borda
		chartrightpadding: 10,
		charttoppadding: 10,
		chartbottompadding: 10,
		chartleftpadding: 10,

		// distancia adicional aplicada ao quadro de trabalho
		chartrightmargin: 25,
		charttopmargin: 25,
		chartbottommargin: 0,
		chartleftmargin: 35,

		numberprefix: '',								// prefixo a ser adicionado nos numeros da escala e do grafico (ex.: R$, $)
		numbersuffix: '',								// sufixo a ser adicionado nos numeros da escala e do grafico (ex.: %, M, Kb)


/// -------------------------------------- PARA ANALISAR ------------------------------------------------------------------

		// estilo basico
		bgcolor: '',									// cor de fundo do componente (frame), suportar cores sep por virgula para fazer gradiente
		bgalpha: 0,										// alpha do fundo do componente

		showborder: 0,									// colocar borda no quadro interno? (ou e' nas colunas?, ver manual do fusioncharts) FALTA
		bordercolor: "#6E98AA",							// cor da borda do componente - quadro inteiro
		areabordercolor: 'ffffff',
		showlabels: 1,									// exibir labels? opcao mestre que altera o padrao das demais



		yaxisname: "",									// legenda na vertical a esquerda do grafico, representando altura dos valores
		xaxisname: '',									// legenda a ser instalada no topo do grafico logo abaixo do quadro de trabalho


		showyaxisvalues: 1,								// mostrar valores verticais da escala? (montar escala?)

		yaxismaxvalue: '',								// teto maximo e travado da escala vertical, para travar valor maximo e teto
		theme: "fint",									// tema de pre-definicao de propriedades antes de adicionar parametros do programador
		plotgradientcolor: '',							// cor de preenchimento da area, uso e aplicacao desconhecido - FALTA



		rotatelabels: 0,								// girar os labels abaixo da coluna para comporta-los melhor
		rotatevalues: 0,								// girar valores para coloca-los na vertical
		valueposition: "auto",


		// grid - definicoes horizontais
		showalternatehgridcolor: 0,						// alternar cor de faixas horizontais com a cor de fundo
		alternatehgridcolor: "ff5904",					// cor da faixa que alternara com a cor de fundo
		alternatehgridalpha: 5,							// alpha da faixa

		divlinecolor: "ff5904",							// linha horizontal que separa uma faixa da outra
		divlinealpha: 20,								// alpha da linha horizontal que separa uma faixa da outra
		divlineisdashed: 1,								// usar linha tracejada?

		vdivlinealpha: 10,								// alpha da linha vertical do grid
		vdivlineisdashed: 0,							// linha vertical do grid pontilhada?
		showalternatevgridcolor: 0,						// construir grid alternando cores na vertical?

		showvalues: 1,									// mostrar valores nas colunas e pontos das linhas dentro do grafico?
		valuepadding: 5,								// afastamento entre o label do valor na area de trabalho e seu ponto de valor na linha

		decimals: 0,									// numero de casas decimais nos valores e labels

		showsum: 1,										// somar valores de colunas empilhadas para mostrar no label/tooltip ?
		stack100percent: 1,								// ?

		// cor padrao da linha que representa valores nos graficos tipo chart com linhas
		linecolor: "FF5904",							// cor da linha
		linealpha: 0,									// alpha da linha
		linethickness: 2,								// largura da linha

		tooltipcolor: '000000',							// cor da letra do tooltip
		tooltipbgcolor: '138dd7',						// cor do tooltip (mouseover)
		tooltipbordercolor: "138dd7",					// borda do tooltip
		showtooltipshadow: 0,							// mostrar sombra no tooltip?
		showpercentintooltip: 0,
		plottooltext: '',								// ?
		plotfillalpha: 95,

		showpercentageinlabel: 0,						// monstrar porcentagem no label?
		animation: 0,									// animar entrada de objetos no grafico ou so aparecer e pronto!?


		// pizza
		pieslicedepth: 30,
		startingangle: 125,								// grau de inicio da pizza
		smartlinecolor: "7D8892",						// cor da linha que aponta valor da pizza
		smartlinethickness: 2,							// em graficos de pizza, a linha que sai da parte e vai ate o valor fora da pizza
														// tem um angulo, esse valor determina o tamanho da parte apos esse angulo
		showpercentvalues: 0,							// mostrar porcentagem da parte da pizza na legenda da parte?
		enablemultislicing: 0,
		slicingdistance: "15",

		defaultcenterlabel: '',							// valor no centro do grafico de rosca/donut sem o mouse em pedaco de pizza
		centerlabel: '',								// texto no centro do grafico de rosca/donut
		pieyscale: 30,


		// desconhecidos:
		showplotborder: 0,
		yaxisvaluespadding: 10,
		showshadow: 0,
		labelsepchar: ': ',
		labeldisplay: '',								// ? WRAP, ROTATE, AUTO
		enablesmartlabels: 0,
		
		numberscalevalue: '',
		numberscaleunit: '',
		defaultnumberscale: '',
		
		useroundedges: 0,
		plotborderalpha: 100,
		numvdivlines: 10,								// ?
		slantlabels: 1,
		labelpadding: 10,								// ?
		labelstep: 2,
		drawanchors: 0,
		useroundededges: 1,
		formatnumberscale: 1,
		plotspacepercent: 50,							// prece ser a escala de espaco entre colunas no grafico de barras
		placevaluesinside: 0,							// colocar o valor dentro da coluna (grafico de barras)
		plotbordercolor: "008ee4",
		plotborderthickness: 3,
		numdivlines: 2,
		use3dlighting: 0,




		pyramidyscale: 40,		

		is2d: 1,
		issliced: 1,

		// graficos de gauge
		manageresize: 1,
		upperlimit: 100,								// limite do gauge
		lowerlimit: 0,									// minimo do gauge

		cylfillcolor: 'cc0000',							// cor de preenchimento do cilindro do gauge
		cylradius: 45,

		majortmnumber: 11,
		majortmcolor: '646F8F',
		majortmheight: 9,
		minortmnumber: 2,
		minortmcolor: '646F8F',
		minortmheight: 3,
		majortmthickness: 1,
		decimals: 0,
		ledgap: 0,
		ledsize: 1,
		ledborderthickness: 4,

		showtickmarks: 0,
		showtickvalues: 0,
		showlimits: 0,

		tickvaluedistance: 20,
		tickmarkdecmials: 0,
		tickmarkgap: 5,
		tickvaluedistance: 10,

		datastreamurl: '',
		refreshinterval: 3,

		lowerlimitdisplay: "Bad",
		upperlimitdisplay: "Good",
		gaugeinnerradius: 0,

		// grafico radar
		pivotfillcolor: '333333',
		pivotradius: 8,
		pivotfillmix: '333333,333333',
		pivotfilltype: 'radial',
		pivotfillratio: '0,100',
		showtickvalues: 1,
		
		radarborderalpha: 50,
		radarborderthickness: 1,
		radarfillcolor: 'FFFFFF',
		ymaxvalue: 10,
		yaxisminvalue: 15000,
	};
	
	// nenhum objeto informado, retornar objeto padrao
	if('object'!=typeof(_chart)) return _stdchart;

	// 1 - converter o tipo de todas as variaveis em _chart de acordo com o tipo em _stdchart
	for(var _k in _chart){
		var _v = _chart[_k];
		var _tv = typeof(_v);
		var _ts = typeof(_stdchart[_k]);
		// igual=pular
		if(_tv==_ts) continue;
		// std undefined, parametro desconhecido, nao e' um parametro padrao do chart
		if(_ts=='undefined') continue;
		// caso o tipo padrao seja numero e o informado for string, converter para numero
		if(_tv=='string' && _ts == 'number'){
			_chart[_k] = stdlib.toint(_v);
			continue;
		}
	}
	
	// importar propriedades do parametro para o stdchart
	if('object'==typeof(_chart)) for(var _kx in _chart) _stdchart[_kx]=_chart[_kx];

	// criticar e impedir burrices do programador
	// FALTA
	
	// retornar stdchar, cujos parametros de _chart ja foram copiados para ele
	return _stdchart;
}














































