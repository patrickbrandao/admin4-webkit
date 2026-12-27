/*

	- 	desenho e configuracao de areas de trabalho


*/

// desenho de textos estaticos
function glib_draw_work(_nid){

	var _id = glib_list[_nid].base_id;
	var _main_width = glib_list[_nid].width;
	var _main_height = glib_list[_nid].height;
	var _chart = glib_list[_nid].chart;
	var _html = '';

/*

		chartrightmargin: 15,
		charttopmargin: 15,
		chartbottommargin: 0,
		chartleftmargin: 15,

*/

	// calcular limites
	// X - distancia do lado esquerdo, deve deixar espaco para o texto de escala
	var _x = _chart.chartleftmargin;
	
	// Y - distancia do topo, abaixo do caption
	var _y = 80;
	_y = glib_list[_nid].metric.caption.y + glib_list[_nid].metric.caption.height;
	
	// WIDTH - largura
	var _width = ((_main_width - _x) - _chart.chartrightmargin);
	// retirar largura da escala esquerda e arrastar quadro para a direita
	_width -= 20; _x += 20;

	// HEIGHT - altura
	var _height = ((_main_height - _y) - _chart.chartbottommargin);
	// retirar espaco da legenda
	if(glib_list[_nid].metric.legend.enable){
		// a altura nao pode invadir a posicao da legenda
		_height -= (_main_height - glib_list[_nid].metric.legend.y);
	}
	// retirar espaco dos textos das categorias
	_height -= 20;

	// retirar espaco do texto horizontal de categorias
	if(_chart.xaxisname != '') _height -= 10;


	// cores
	var _canvasbgcolor = _chart.canvasbgcolor; if(_canvasbgcolor=='') _canvasbgcolor = 'none';
	var _canvasbordercolor = _chart.canvasbordercolor; if(_canvasbordercolor=='') _canvasbordercolor = 'none';
	var _canvasborderthickness = _chart.canvasborderthickness;
	var _canvasbgalpha = _chart.canvasbgalpha; if(_canvasbgalpha) _canvasbgalpha = 'none';

	_html += '<g class="'+_id+'_workframe1">';
	_html += '<rect x="'+_x+'" y="'+_y+'" width="'+_width+'" height="'+_height+'" rx="0" ry="0"';
	_html += ' stroke-width="'+_canvasborderthickness+'"';
	_html += ' stroke="'+_canvasbordercolor+'"';
	_html += ' stroke-linejoin="miter"';
	_html += ' fill="'+_canvasbgcolor+'"';
	_html += ' fill-opacity="'+_canvasbgalpha+'" ';
	//stroke-opacity: 1;" fill-opacity="1"
	_html += ' style="fill-opacity: '+_canvasbgalpha+'; stroke: '+_canvasbordercolor+'; stroke-linejoin: miter; fill: '+_canvasbgcolor+';"';
	_html += '></rect>';
	_html += '</g>';

	glib_list[_nid].html[11] = _html;


	// registrar metrica da area de trabalho
	glib_list[_nid].metric.work.enable = 1;
	glib_list[_nid].metric.work.width = _width;
	glib_list[_nid].metric.work.height = _height;
	glib_list[_nid].metric.work.x = _x;
	glib_list[_nid].metric.work.y = _y;

	// registrar area permitida para desenho de valores
	
	_width -= _chart.chartrightpadding;
	_width -= _chart.chartleftpadding;
	
	_height -= _chart.charttoppadding;
	_height -= _chart.chartbottompadding;
	
	_x += _chart.chartleftpadding;
	_y += _chart.charttoppadding;

	
	glib_list[_nid].metric.draw.enable = 1;
	glib_list[_nid].metric.draw.width = _width;
	glib_list[_nid].metric.draw.height = _height;
	glib_list[_nid].metric.draw.x = _x;
	glib_list[_nid].metric.draw.y = _y;




	// esboco temporario da area de desenho
	// DEBUG: remover ::
	if(0){
			_html  = '<g class="'+_id+'_workframe2">';
			_html += '<rect x="'+glib_list[_nid].metric.draw.x+'" y="'+glib_list[_nid].metric.draw.y;
			_html += '" width="'+glib_list[_nid].metric.draw.width+'" height="'+glib_list[_nid].metric.draw.height+'" rx="0" ry="0"';
			_html += ' stroke-width="0.1"';
			_html += ' stroke="#000000"';
			_html += ' stroke-linejoin="miter"';
			_html += ' fill="rgba(0,0,0,0.1)"';
			_html += ' style="stroke: #000000; stroke-linejoin: miter; fill: rgba(0,0,0,0.1);"';
			_html += '></rect>';
			_html += '</g>';
			glib_list[_nid].html[12] = _html;
	}
	// FIM DEBUG


}




















