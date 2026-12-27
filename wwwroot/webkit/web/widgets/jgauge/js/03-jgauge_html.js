

// construtores de esquemas de gauge
function jgauge_html(_nid){
	if('object'!=typeof(jgauge_list[_nid])) return;
	switch(jgauge_list[_nid].type){
		case 'vgauge':
		case 'hgauge':
			return jgauge_html_default(_nid);
			break;
		case 'multicore': break;
	}
	return '?';
}


// retornar gauge simples
function jgauge_html_default(_nid){
	// jgauge_list[_nid].type

	// tamanhos
	var _w = jgauge_list[_nid].width;
	var _h = jgauge_list[_nid].height;

	// cores
	var _cb = jgauge_list[_nid].color.border;
	var _cf = jgauge_list[_nid].color.fill;
	var _cl = jgauge_list[_nid].color.label;
	

	// detalhador de fundo - remover solidez da cor
	var _bgd = '';
	_bgd = 'smui-doted-black';

	// html de retorno
	var _html = '';

	// stdlib.logit("Style=["+jgauge_list[_nid].style+"]");

	// !
	_html+= '<div id="'+jgauge_list[_nid]._main_id+'" class="jgauge_'+jgauge_list[_nid].style+' jgauge_'+jgauge_list[_nid].type+'"';
	_html+= ' style="width: '+_w+'px; height: '+_h+'px; border: 1px solid '+_cb+';">';
	
		// medida MEDIA
		_html+= '<div class="jgauge_avg" id="'+jgauge_list[_nid]._avg_id+'"';
		_html+= ' style="background-color: '+_cf+'"></div>';
		
		// medida ATUAL
		_html+= '<div class="jgauge_fill '+_bgd+'" id="'+jgauge_list[_nid]._fill_id+'"';
		_html+= ' style="background-color: '+_cf+'"></div>';

	// !
	_html+= '</div>';


	// label
	if(jgauge_list[_nid].show_value){
		_html+= '<div id="';
		_html+= jgauge_list[_nid]._label_id;
		_html+= '" style="text-align: center; height: 10px; top: 0px; left: 0px; color: #';
		_html+= _cl;
		_html+= ';font-size: 9px;font-family:Verdana, Geneva, sans-serif;"></div>';

	}
	
	return _html;
	
}













