/*

	- 	desenho e configuracao metrico de titulos


*/

// desenho de titulos
function glib_draw_title(_nid){

	var _id = glib_list[_nid].base_id;
	var _G = glib_list[_nid];
	var _C = glib_list[_nid].chart;
	
	var _cid = _id+'caption';
	var _html_title = '';

	// caso nao seja especificado titulo propositalmente, pular
	if(_C.caption==''){
		return;
	}

	// Construir titulos
	
	// fazer medida
	var _xcenter = _G.width / 2;
	var _y_start = _C.captionpadding;
	var _ytop = _y_start;
	if(!_ytop) _ytop = 10;

	// TITULO
	_html_title += '<g id="'+_id+'caption">';
	_html_title += '<text id="'+_id+'c1"';
	_html_title += ' class="glib-caption"';
	_html_title += ' fill="#025b6a"';
	_html_title += ' x="'+_xcenter+'" y="'+_ytop+'"';
	_html_title += ' text-anchor="middle" stroke="none"';
	_html_title += ' style="';
	_html_title += 'fill: rgb(2, 91, 106); text-anchor: middle; stroke: none;';
	_html_title += 'font-family: '+_C.captionfont+'; font-size: '+_C.captionfontsize+'px; '+(_C.captionfontbold?'font-weight: bold;':'')+'"';
	_html_title += ' font-family="'+_C.captionfont+'" font-size="'+_C.captionfontsize+'px" '+(_C.captionfontbold?'font-weight="bold"':'');
	_html_title += ' dy="'+_C.captionfontsize+'">';
	_html_title += '<tspan id="'+_id+'c2" dy="'+_C.captionfontsize+'">'+_C.caption+'</tspan>';
	_html_title += '</text>';
	_html_title += '</g>';

	// afastar subtitulo para baixo, 4 de espaco para nao embolar
	var _pad = _C.captionpadding + _C.subcaptionpadding;
	if(!_pad) _pad = 4;
	_ytop += (_C.captionfontsize) + _pad;


	// SUB-TITULO

	// fabricar sub-titulo
	if(_C.subcaption != ''){
		_html_title += '<g id="'+_id+'subcaption">';
		_html_title += '<text id="'+_id+'sc1" class="glib-subcaption"';
		_html_title += ' fill="#025b6a"';
		_html_title += ' x="'+_xcenter+'" y="'+_ytop+'"';
		_html_title += ' text-anchor="middle" stroke="none"';
		_html_title += ' style="';
		_html_title += 'fill: rgb(2, 91, 106); text-anchor: middle; stroke: none;';
		_html_title += ' font-family: '+_C.captionfont+';';
		_html_title += ' font-size: '+_C.subcaptionfontsize+'px; '+(_C.subcaptionfontbold?'font-weight: bold;':'');
		_html_title += '"';

		_html_title += ' font-family="'+_C.captionfont+'"';
		_html_title += ' font-size="'+_C.subcaptionfontsize+'px" '
		_html_title += (_C.subcaptionfontbold?'font-weight="bold"':'');
		_html_title += '>';
		_html_title += '<tspan id="'+_id+'subcaption2" dy="'+_C.subcaptionfontsize+'">'+_C.subcaption+'</tspan>';
		_html_title += '</text>';
		_html_title += '</g>';
	}

	glib_list[_nid].html['title'] = _html_title;


	// afastamenteo a ser obedecido pelos quadros abaixo do titulo
	_pad = _C.subcaptionpadding;
	_ytop += (_C.subcaptionfontsize+10) + _pad;

	// registrar metrica do titulo
	glib_list[_nid].metric.caption.x = 0;
	glib_list[_nid].metric.caption.y = _y_start;

	glib_list[_nid].metric.caption.enable = 1;
	glib_list[_nid].metric.caption.width = _G.width;
	glib_list[_nid].metric.caption.height = _ytop;



}












