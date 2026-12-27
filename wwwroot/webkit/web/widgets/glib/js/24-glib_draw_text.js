/*

	- 	desenho e configuracao metrico de textos informativos estaticos


*/

// funcao para abreviacao de numeros demonstrados em tela
function number_format(_n){
	var _a = _n;
	var _s = ''; // sufixo
	var _e = 0;
	while(_n > 10){ _e++; _n /= 10; }
	
	
	
}




// imprimir escala de valores
function glib_draw_scale(_nid){

	var _id = glib_list[_nid].base_id;
	var _chart = glib_list[_nid].chart;
	var _draw = glib_list[_nid].metric.draw;
	var _work = glib_list[_nid].metric.work;
	var _html = '';

	var _numbersuffix = _chart.numbersuffix;
	var _numberprefix = _chart.numberprefix;

	var _height = _draw.height;
	var _min_value = _chart.min_value;
	var _max_value = _chart.max_value;
	var _range_value = _chart.range_value;
	var _hlines = glib_list[_nid].hlines; if(!_hlines) _hlines = 6;

	// densidade y/valor
	var _py = (_height && _range_value) ? (_height / _range_value) : 1;
	var _scale_space = (_height && _hlines) ? (_height / _hlines) : 10;

	// calcular intervalo de itens na escala
	var _vp = _range_value / _hlines;
	var _vp_value = glib_get_ceil(_vp);
	
	//stdlib.logit("Vertical part="+_vp+" _ceil_vp="+_vp_value+" hlines="+_hlines);
	//stdlib.logit("Y density value="+_py);
	//stdlib.logit("Scale: min="+_min_value+" max="+_max_value+" height="+_height+"px range_value="+_range_value+" scale-iten-distance="+_scale_space+"px");

	// imprimir escala
	_html = '<g class="'+_id+'_scale">';
	var _value = _min_value;
	var _y_base = _draw.y + _draw.height;
	var _x = _draw.x;

	//var _y = _y_base;
	for(var _i = 0; _i <= _hlines; _i++){
		//var _v = (_v>1000 ? stdlib.number_abrev(_value, '.', ',', 2) : _value);
		var _v = stdlib.toint(_value);
		if(_v >= 10000){
			_v = stdlib.number_abrev(_v, '.', ',', 0);
		}else if(_v >= 1000){
			_v = stdlib.number_abrev(_v, '.', ',', 1);
		}
		
		var _txt = _numberprefix + _v + _numbersuffix;

		// elevar o texto decrementando o y
		var _y = _y_base - (_i * _scale_space);

		_html += '<text class="glib-label" fill="#555555" x="'+_x+'" y="'+_y+'" text-anchor="end" transform="matrix(1,0,0,1,0,0)" stroke="none" style="fill: rgb(85, 85, 85); text-anchor: end; stroke: none; font-family: Verdana, sans; font-size: 10px;" font-family="Verdana,sans" font-size="10px" font-weight="normal" font-style="10px">';	
		_html += '<tspan dy="4" x="50">'+_txt+'</tspan>';
		_html += '</text>';

		// linha horizontal de grid
		_html += '<line x1="'+_work.x+'" y1="'+_y+'" x2="'+ (_work.x + _work.width) + '" y2="'+_y+'" style="stroke: #999999;stroke-width:0.2"></line>';

		// valor do proximo item na escala
		_value += _vp_value;
	}
	_html += '</g>';


	glib_list[_nid].html[103] = _html;

	// publicar global
	glib_list[_nid].chart.py = _py;
	glib_list[_nid].chart.vp_value = _vp_value;
	glib_list[_nid].chart.hlines = _hlines;

}


// desenho de textos estaticos
function glib_draw_text(_nid){

	var _id = glib_list[_nid].base_id;
	var _main_width = glib_list[_nid].width;
	var _main_height = glib_list[_nid].height;
	var _chart = glib_list[_nid].chart;
	var _html = '';

	var _xseries = glib_list[_nid].sdata;
	var _series = glib_list[_nid].series;
	var _c = glib_list[_nid].series_count;
	var _categories = glib_list[_nid].categories;
	var _cats_count = glib_list[_nid].categories_count;
	var _cats = glib_list[_nid].cats;
	var _categories_text = glib_list[_nid].categories_text;
	var _cat_text = {};

	var _draw = glib_list[_nid].metric.draw;
	var _work = glib_list[_nid].metric.work;

	var _cats_x = {};

// X e Y axis

	// texto vertical a esquerda
	var _yaxis_x = 0;
	var _yaxis_y = glib_list[_nid].metric.draw.y + glib_list[_nid].metric.draw.height / 2 - 10;
	if(_chart.yaxisname != ''){
		_html = '<g class="'+_id+'_yaxis">';
		_html += '<text x="0" y="0"';
		_html += ' fill-opacity="1"';
		_html += ' fill="#49563a"';
		_html += ' text-anchor="middle"';
		_html += ' style="fill-opacity: 1; fill: rgb(73, 86, 58); text-anchor: middle; font-size: 10px; stroke: none;"';
		_html += ' transform="matrix(0,-1,1,0,'+_yaxis_x+','+_yaxis_y+')" font-size="10px" stroke="none"';
		_html += '>';
		_html += '<tspan dy="10" x="0">'+_chart.yaxisname+'</tspan>';
		_html += '</text>';
		_html += '</g>';
		glib_list[_nid].html[13] = _html;
	}


	// texto horizontal abaixo do quadro visivel
	var _xaxis_x = glib_list[_nid].metric.work.x + (glib_list[_nid].metric.work.width / 2);
	var _xaxis_y = glib_list[_nid].metric.work.y + glib_list[_nid].metric.work.height + 30;
	if(_chart.xaxisname != ''){
		_html = '<g class="'+_id+'_xaxis">';
		_html += '<text x="0" y="0"';
		_html += ' fill-opacity="1"';
		_html += ' fill="#49563a"';
		_html += ' text-anchor="middle"';
		_html += ' style="fill-opacity: 1; fill: rgb(73, 86, 58); text-anchor: middle; font-size: 10px; stroke: none;"';
		_html += ' transform="matrix(1,0,0,1,'+_xaxis_x+','+_xaxis_y+')" font-size="10px" stroke="none"';
		_html += '>';
		_html += '<tspan dy="0" x="0">'+_chart.xaxisname+'</tspan>';
		_html += '</text>';
		_html += '</g>';
		glib_list[_nid].html[14] = _html;
	}


	// desenhar categorias
	//stdlib.logit("Categorias: "+_cats_count+" - "+stdlib.debugobj(_categories))
	//stdlib.logit('CATS: '+stdlib.debugobj(_cats));

	// preparar categorias e traducoes
	if('object'!=typeof(_categories_text)) _categories_text = {};
	for(var _k in _categories){
		var _ct = _categories[_k];
		var _txt = _ct;
		if('string'==typeof(_categories_text[_ct])) _txt = _categories_text[_ct];
		_cat_text[_k] = {0:_txt,1:_ct};
	}
	//stdlib.logit("CatTexts: "+stdlib.debugobj(_cat_text));

	// dividir marcadores para categorias
	var _x_space = 0;		// espaco entre categorias
	var _x_start = _draw.x;	// inicio das categorias
	if(_cats_count <= 3){
		
		// espaco de impressao espacado para afastar dos limites
		_x_space = _draw.width / (_cats_count + 1);
		_x_start += _x_space;
		
	}else{
		// espaco de impressao comecando e terminando nos limites
		_x_space = _draw.width / (_cats_count - 1);
	}

	// desenhar categorias
	_html  = '<g class="'+_id+'_cat_labels">';
	var _x = _x_start;
	var _y = _work.y + _work.height;
	for(var _k in _cat_text){
		var _txt = _cat_text[_k][0];
		var _cat = _cat_text[_k][1];
		_cats_x[_cat] = _x;
		
		_html += '<text fill-opacity="1" fill="#555555"';
		_html += ' x="'+_x+'" y="'+_y+'"';
		_html += ' text-anchor="middle"';
		_html += ' transform="matrix(1,0,0,1,0,0)"';
		_html += ' stroke="none" style="';
			_html += 'fill-opacity: 1;';
			_html += 'fill: rgb(85, 85, 85);';
			_html += 'text-anchor: middle;';
			_html += 'stroke: none;';
			_html += 'font-family: Verdana, sans;';
			_html += 'font-size: 10px;';
			_html += 'font-weight: normal;';
			_html += 'font-style: normal;';
		_html += '" font-family="';
		_html += 'Verdana,sans';
		_html += '" font-size="10px" font-weight="normal" font-style="normal">';
		_html += '';
		_html += '<tspan dy="12" x="'+_x+'">';
		_html += _txt;
		_html += '</tspan>';
		_html += '</text>';
	
		// saltar
		_x += _x_space;

	}
	_html += '</g>';
	glib_list[_nid].cats_x = _cats_x;
	glib_list[_nid].html[101] = _html;

	// imprimir escala de valores
	glib_draw_scale(_nid);



}









