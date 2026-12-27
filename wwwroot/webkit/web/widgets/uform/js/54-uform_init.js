
// uForm - formularios dinamicos, auto-criticados e remoto-controlados ----------------------------------------

// lista de componentes de formularios ativos
uform_radio_list = {};
uform_check_list = {};
uform_checklist_list = {};
uform_input_list = {};
uform_rating_list = {};
uform_text_list = {};
uform_select_list = {};

// variaveis globais de controle
uform_select_lastnid = 0;	// nid do ultimo select envolvido em eventos, valor zero significa que eventos foram encerrados

// lista de formularios com relatoriomento com componentes filhos
uform_list = {};

// uForm - objetos globais
uform_input_events = {
	0: 'onblur',
	1: 'onchange',
	2: 'onclick',
	3: 'ondblclick',
	4: 'onfocus',
	5: 'onkeydown',
	6: 'onkeypress',
	7: 'onkeyup',
	8: 'onmousedown',
	9: 'onmousemove',
	10: 'onmouseout',
	11: 'onmouseover',
	12: 'onmouseup',
	13: 'onselect',
	14: 'oninput'
};

