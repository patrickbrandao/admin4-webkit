/*

	tratar os dados pelos quais os graficos serao gerados


*/

function glib_prepare_data(_nid){

	var _sdata = glib_list[_nid].sdata;
	var _xseries = {};	// dados da serie validados
	var _series = {};
	var _c = 0;

	var _min_value = (glib_list[_nid].min_value===false ? 0 : false);
	var _max_value = false;
	var _range_value = 0;

	// categorias nas series
	var _categories = {};
	var _cats = {};
	var _cats_count = 0;

	// 1 - escanear para obter categorias
	if('object'==typeof(glib_list[_nid].categories)){
		// obter categorias manuais, o programador travou quais categorias devem ser consideradas em cada serie
		var _xcats = (glib_list[_nid].categories);
		for(var _n in _xcats){
			var _cat_name = _xcats[_n];
			_cats[_cat_name] = _cats_count;
			_categories[_cats_count] = _cat_name;
			_cats_count++;
		}
	}else{
		// obter categorias das series automaticamente, coletar todas as categorias possiveis em todas as series
		for(var _sname in _sdata){
			var _serie_data = _sdata[_sname];
			if('object'==typeof(_serie_data)){
				for(var _cat in _serie_data){
					if('undefined'==typeof(_cats[_cat])){
						_categories[_cats_count] = _cat;
						_cats[_cat] = _cats_count;
						_cats_count++;
					}
				}
			}
		}
	}
	//stdlib.logit("Categorias: "+_cats_count+" - "+stdlib.debugobj(_categories)+' CATS: '+stdlib.debugobj(_cats));
	

	// analisar serias
	_c = 0;
	for(var _sname in _sdata){
		_series[_c] = _sname;
		var _serie_data = _sdata[_sname];
	
		// serie sem dados
		if('object'!=typeof(_serie_data)) continue;

		_xseries[_sname] = {};
		for(var _cat in _cats){
			// categoria nao declarada, colocar false para picotar
			var _v = ('undefined'==typeof(_serie_data[_cat])) ? false : _serie_data[_cat];
			_xseries[_sname][_cat] = _v;
			if(_v===false) continue;

			// coletar minimo e maximo
			if(_min_value===false || _v < _min_value) _min_value = (_v);
			if(_max_value===false || _v > _max_value) _max_value = (_v);
			
		}
		_c++;
	}

	// sincronizar dados
	glib_list[_nid].sdata = _xseries;
	glib_list[_nid].series = _series;
	glib_list[_nid].series_count = _c;
	glib_list[_nid].categories = _categories;
	glib_list[_nid].categories_count = _cats_count;
	glib_list[_nid].cats = _cats;

	if(_min_value===false) _min_value = 0;
	if(_max_value===false) _max_value = 100;
	if(glib_list[_nid].min_value===false){
		glib_list[_nid].chart.min_value = _min_value;
	}else{
		glib_list[_nid].chart.min_value = glib_list[_nid].min_value;
	}
	if(glib_list[_nid].max_value===false){
		// maximo automatico, incrementar 5% para ajudar no calculo seguro da escala
		if(_max_value) _max_value += (_max_value*0.05);
		glib_list[_nid].chart.max_value = glib_get_ceil(_max_value);
	}else{
		glib_list[_nid].chart.max_value = glib_list[_nid].max_value;
	}
	glib_list[_nid].chart.range_value = (glib_list[_nid].chart.max_value - glib_list[_nid].chart.min_value);


}

// calcular melhor valor para criar escala
function glib_get_ceil(_n){
	var _e = 0;
	// reduzir a elevacao para obter numeros simples para calcular
	while(_n > 10){ _e++; _n /= 10; }
	_n = Math.ceil(_n);
	while(_e--) _n *= 10;
	return _n;
}







