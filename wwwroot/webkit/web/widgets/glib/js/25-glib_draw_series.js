/*

	desenhar series no grafico


*/
function glib_draw_series(_nid){

	var _id = glib_list[_nid].base_id;
	var _chart = glib_list[_nid].chart;
	var _draw = glib_list[_nid].metric.draw;
	var _html = '';

	// linha horizontal de base da area de desenho
	var _y_base = _draw.y + _draw.height;

	var _numbersuffix = _chart.numbersuffix;
	var _numberprefix = _chart.numberprefix;

	var _height = _draw.height;
	var _min_value = _chart.min_value;
	var _max_value = _chart.max_value;
	var _range_value = _chart.range_value;
	var _hlines = _chart.hlines;

	var _py = _chart.py;
	var _vp_value = _chart.vp_value;

	// codigo da paleta
	var _palet = (_chart.palettecolors);

	// sincronizar dados
	var _xseries = glib_list[_nid].sdata;
	var _series = glib_list[_nid].series;
	var _series_count = glib_list[_nid].series_count;
	var _categories = glib_list[_nid].categories;
	var _cats_count = glib_list[_nid].categories_count;
	var _series_text = glib_list[_nid].series_text;
	var _cats = glib_list[_nid].cats;
	var _cats_x = glib_list[_nid].cats_x;

	stdlib.logit("_palet="+stdlib.debugobj(_palet));
	stdlib.logit("_xseries="+stdlib.debugobj(_xseries));
	stdlib.logit("_series="+stdlib.debugobj(_series));
	stdlib.logit("_series_count="+_series_count);
	stdlib.logit("_series_text="+_series_text);
	stdlib.logit("_categories="+stdlib.debugobj(_categories));
	stdlib.logit("_cats_count="+stdlib.debugobj(_cats_count));
	stdlib.logit("_cats="+stdlib.debugobj(_cats));
	stdlib.logit("_cats_x="+stdlib.debugobj(_cats_x));

	_html = '<g>';

	// serie por serie
	var _color_idx = 0;
	var _html_lines = '';
	var _html_overlay = '';
	for(var _ks in _series){
		var _serie = _series[_ks];
		var _color = _palet[_color_idx++];
		
		// obter categorias da serie
		var _scats = _xseries[_serie];
		
		//stdlib.logit("Print serie "+_serie+" :: "+stdlib.debugobj(_scats));
		var _j = 0;
		var _last_x = false;
		var _last_y = false;
		for(var _cat in _scats){
			var _vv = _scats[_cat];
			var _ys = _vv * _py;
			var _y = _y_base - _ys;
			
			if(_vv===false){
				_last_x = false;
				_last_y = false;
				continue;
			}
			
			// linha vertical de representacao da categoria
			var _x = _cats_x[_cat];
			
			stdlib.logit("Serie "+_serie+"["+_color+"] Cat "+_cat+" value "+_vv+" YS="+_ys+" Y="+_y);
	
			// linha da ultima medida para essa
			if(_last_x !== false && _last_y !== false){
				_html_lines += '<line x1="'+_last_x+'" y1="'+_last_y+'" x2="'+_x+'" y2="'+_y+'" style="stroke:'+_color+';stroke-width:2" />';
			}

			// bolinha da medida corrente		
			_html_overlay += '<circle cx="'+_x+'" cy="'+_y+'" r="4.5" fill="#ffffff" stroke="#f8bd19" stroke-width="1.2" style="fill: '+_color+'; stroke: #ffffff; fill-opacity: 1;stroke-opacity: 1;" fill-opacity="1"></circle>';
			//_html += '<circle cx="'+_x+'" cy="'+_y+'" r="5" stroke="#c0c0c0" stroke-opacity="0.000001" stroke-width="1" fill-opacity="0.000001" fill="#c0c0c0" style="stroke: rgb(192, 192, 192); stroke-opacity: 0.000001; fill-opacity: 0.000001; fill: '+_color+';"></circle>';
			
			
			_last_x = _x;
			_last_y = _y;
		}
		
	}
	_html += _html_lines;
	_html += _html_overlay;
	
	_html += '</g>';

	glib_list[_nid].html[111] = _html;


}




























