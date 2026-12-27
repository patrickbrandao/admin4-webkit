
/*

	construir prototipo do grafico em HTML

*/

// construir estrutura basica do SVG
function glib_html_boot(_nid){

	var _header = '';

	// inicio
	var _id = glib_list[_nid].base_id;
	var _C = glib_list[_nid].chart;
	
	// SVG tag mestre
	_header += '<svg';
	_header += ' version="1.1"';
	_header += ' xmlns="http://www.w3.org/2000/svg"';
	_header += ' id="'+glib_list[_nid].svg_id+'"';
	_header += ' style="overflow: hidden; -webkit-tap-highlight-color: rgba(0, 0, 0, 0); -webkit-user-select: none; cursor: default; position: relative; background-color: rgb(255, 255, 255);"';
	_header += ' width="'+glib_list[_nid].width+'"';
	_header += ' height="'+glib_list[_nid].height+'"';
	_header += '>';

	_header += '<desc>'+stdlib.htmlentities(_C.description)+'</desc>';

	glib_list[_nid].html[0] = _header;
	

}
