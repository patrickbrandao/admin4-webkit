/* lista global de objetos wide */

/* cadastro de janelas */
wide_list = {};

/* propriedades da janela do navegador */
wide_global = {
	_installed: false,
	_callonfocus: true,
	
	// controle de foco
	focus_actual: 0,		// nid da janela com o foto atual
	focus_last: 0,			// nid da janela com foco anterior
	focus_next: 0,			// nid da janela com preferencia a obter o foco
	
	// proteçao de espacos - impede que a janela saida da area de trabalho
	offset_top: 10,			// distancia do topo que nunca será infringida
	offset_left: 10,		// distancia da esquerda que nunca será infringida
	offset_right: 10,		// distancia da direita que nunca será infringida
	offset_bottom: 10,		// distancia da base que nunca será infringida

	// posicao padrao de todos as janelas
	position: false,

	// estilo padrao
	style: 'emim',

	// familia de icone padrao por estilo de janela (stdlib.icon_class):
	// nome de icone sem prefixo usa a familia do estilo; "sm:x"/"lu:x" sempre vencem.
	// Ex.: wide_global.icon_prefix.white = 'lu'; -> icon:'save' vira Lucide.
	icon_prefix: {
		emim: 'sm', dmim: 'sm', white: 'sm', thing: 'sm',
		swhite: 'sm', sblack: 'sm', xwhite: 'sm', xblack: 'sm'
	},

	// camada de profundidade das janelas
	z: 5000,

	// tamanho do ambiente obtido de getscenario
	width: 500,
	height: 300,
	
	// posicao inicial da ultima janela criada, recordar para evitar sobrepor posicao
	last_top: 0,
	last_left: 0,
	

	// elemento DOM no qual esta sendo aplicado as posicoes do mouse para movimento da janela
	drag_element: false,

	// status de movimento de mouse
	__dragging: false,
	
	// posicoes de movimento do mouse durante captura para movimento da janela
	drag_x: 0,
	drag_y: 0,
	drag_id: '',
	drag_nid: 0,
	
	// posicoes para redimensionamento da janela
	resize_x: 0,
	resize_y: 0,
	resize_width: 0,
	resize_height: 0,
	resize_id: '',
	resize_nid: 0,
	__resizing: false,

	// elemento DOM no qual esta sendo aplicado as posicoes do mouse para mudar o tamanho da janela
	resize_element: false

};

