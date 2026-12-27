/*

	- 	desenho e configuracao metrico de legendas informativas


*/

// desenho de legendas
function glib_draw_legend(_nid){
	var _chart = glib_list[_nid].chart;

	// abortar se legendas estiverem desativadas
	if(!_chart.showlegend){
		glib_list[_nid].metric.legend.enable = 0;
		return;
	}

	var _html = '';
	var _id = glib_list[_nid].base_id;
	var _main_width = glib_list[_nid].width;
	var _main_height = glib_list[_nid].height;
	var _series_text = glib_list[_nid].series_text;
	if('object'!=typeof(_series_text)) _series_text = {};

	
	// espaco entre itens da legenda
	var _start_x = 0;
	var _total_w = 0;
	var _item_width = _chart.legendwidth;
	var _pad = _chart.legendpadding;
	var _i = 0;
	var _ser_count = glib_list[_nid].series_count;
	var _sers = glib_list[_nid].series;
	var _char_width = 6; // largura de cada caracter da legenda
	
	// codigo da paleta
	var _palet = (_chart.palettecolors);

	// traduzir textos das series
	var _texts = {};
	for(var _k in _sers){
		var _sname = _sers[_k];
		var _txt = _sers[_k];
		if('string'==typeof(_series_text[_txt])) _txt = _series_text[_txt];
		_texts[_k] = {0:_txt, 1:_sname};
	}

	// calcular tamanho da legenda
	if(!_pad) _pad = 20;
	var _max_len = 0;
	var _j = 0;
	for(var _k in _texts){
		var _txt = _texts[_k][0];
		var _l = stdlib.strlen(_txt);
		var _w = _l * _char_width; // largura total do texto na legenda
		_total_w += _w;
		if(_j++) _total_w += _pad;
	}

	// calcular x inicial das legendas, metade do tamanho total menos metade do tamanho das legendas
	_start_x = (_main_width / 2) - (_total_w / 2);
	// adicionar margem esquerda
	_start_x += (_chart.chartleftmargin?_chart.chartleftmargin/2:0);
	
	// calcular posicao do quadro da legenda
	var _frame_x = _start_x;
	var _frame_y = _main_height - 25;
	
	
	// stdlib.logit("Legend total_width: "+_total_w+" start_x: "+_start_x+" cat_count: "+_ser_count+" width="+_main_width+" start x = "+_start_x);
	// stdlib.logit(_sers);
	// stdlib.logit(_palet);

	_html += '<g class="'+_id+'_legend" transform="matrix(1,0,0,1,'+_frame_x+','+_frame_y+')">';
	var _x_move = 0;
	for(var _k in _texts){
		var _c = (_i++);
		var _color = _palet[_c];

		var _text = _texts[_k][0];	 		
		var _serie = _texts[_k][1];	 		

		var _l = stdlib.strlen(_text);
		var _w = _l * _char_width;

		var _x = _x_move + (_c?_pad:0); // posicao base
		var _x_text = _x+10;			// posicao do texto
		var _x_ico = _x;				// posicao do icone

		// incrementar para posicao do proximo
		_x_move += (_w + _pad);
		
		//stdlib.logit(" LEGENDA: width="+_w+" X="+_x+" TEXT="+_text+" XMOVE="+_x_move);

		_html += '<text class="fusioncharts-legenditem" x="'+(_x_text)+'" y="6.5" fill="#555555" text-anchor="start" font-size="10px" stroke="none" style="fill: rgb(85, 85, 85); text-anchor: start; cursor: pointer; font-size: 10px; stroke: none;">';
		_html += '	<tspan dy="9.7890625" x="'+_x_text+'">'+_text+'</tspan>';
		_html += '</text>';
		
		_html += '<path stroke-width="3" stroke="#f8bd19" stroke-opacity="1" d="M'+(_x_ico-6)+',12.5L'+(_x_ico+6)+',12.5" fill="none" style="stroke: '+_color+'; stroke-opacity: 1; cursor: pointer; fill: none;">';
		_html += '</path>';
	
		_html += '<circle cx="'+_x+'" cy="12.5" r="3.3" fill="#ffffff" stroke="#f8bd19" fill-opacity="1" stroke-width="1" style="fill: rgb(255, 255, 255); stroke: '+_color+'; cursor: pointer; fill-opacity: 1;">';
		_html += '</circle>';

	}
	_html += '</g>';

	glib_list[_nid].html[90] = _html;

	// exportar largura caso tenha sido calculada
	if(!glib_list[_nid].chart.legendwidth) glib_list[_nid].chart.legendwidth = _item_width;
	if(!glib_list[_nid].chart.legendpadding) glib_list[_nid].chart.legendpadding = _pad;

	// registrar metrica da legenda
	glib_list[_nid].metric.legend.enable = 1;
	glib_list[_nid].metric.legend.width = _total_w;
	glib_list[_nid].metric.legend.height = 30;
	glib_list[_nid].metric.legend.x = _frame_x;
	glib_list[_nid].metric.legend.y = _frame_y;





/*

<g class="fusioncharts-legend" transform="matrix(1,0,0,1,238.5,260.5)">

	<text class="fusioncharts-legenditem" x="23" y="6.5" fill="#555555" text-anchor="start" font-size="10px" stroke="none" style="fill: rgb(85, 85, 85); text-anchor: start; cursor: pointer; font-size: 10px; stroke: none;">
		<tspan dy="9.7890625" x="23">2013</tspan>
	</text>

	<path stroke-width="3" stroke="#f8bd19" stroke-opacity="1" d="M7,12.5L18,12.5" fill="none" style="stroke: rgb(248, 189, 25); stroke-opacity: 1; cursor: pointer; fill: none;">
	</path>

	<circle cx="12.5" cy="12.5" r="3.3" fill="#ffffff" stroke="#f8bd19" fill-opacity="1" stroke-width="1" style="fill: rgb(255, 255, 255); stroke: rgb(248, 189, 25); cursor: pointer; fill-opacity: 1;">
	</circle>

</g>


*/
	

}