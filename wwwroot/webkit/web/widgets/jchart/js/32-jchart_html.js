/*
	
*/

function jchart_schema(_nid){
	var _html = '';
	var _st = '';
	
	// varificar se há css nativo a instalar
	_st = stdlib.mkstyle(jchart_list[_nid].chart);

	// canvas do conteudo grafico
	_html += '<canvas id="'+jchart_list[_nid].canvas_id+'"';
	_html += ' width="'+jchart_list[_nid].chart.width+'"';
	_html += ' height="'+jchart_list[_nid].chart.height+'"';
	_html += ' class="jchart_canvas" style="'+_st+'">Erro HTML5: nao suportado.</canvas>';


	// area de desenho livre atras do grafico
	_html += '<div id="'+jchart_list[_nid].draw_id+'" class="jchart_draw"></div>';

	// valores verticais
	_html += '<div id="'+jchart_list[_nid].vaxis_id+'" class="jchart_vaxis"></div>';

	// legenda
	_html += '<div id="'+jchart_list[_nid].legend_id+'" class="jchart_legend"></div>';

	// titulo
	_html += '<div id="'+jchart_list[_nid].title_id+'" class="jchart_title"></div>';


	return(_html);
}



