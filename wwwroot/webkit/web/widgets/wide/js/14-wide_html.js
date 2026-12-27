// construtores de partes HTML 

// obter informacoes sobre estilo de janela e medidas para correçoes 
function wide_style_metric(_nid){
	var _metrics = {
		top: 0,		// espaco entre topo real e topo do conteudo
		left: 0,
		right: 0,
		bottom: 0,
		width: 0,
		height: 0
	};
	var _style = wide_list[_nid].style;
	// padrao
	_metrics.width = 16;
	_metrics.height = 42;

	switch(_style){
		case 'thing':
			_metrics.width = 2;
			_metrics.height = 26;
			break;
		// estilos MinUI: 8px por lado e na base (como o white), topo 38px (cabecalho 36 + 2)
		case 'swhite':
		case 'sblack':
		case 'xwhite':
		case 'xblack':
			_metrics.width = 16;
			_metrics.height = 46;
			break;
	}
	return(_metrics);
}

// classes CSS do div mestre da janela
// _enabled: 1 = janela com foco (wide_enabled), 0 = sem foco (wide_disabled)
// estilos de uma mesma familia ganham uma classe extra comum (ex.: wide_minui),
// para que o CSS compartilhado nao precise repetir o seletor de cada estilo
function wide_style_class(_nid, _enabled){
	var _style = wide_list[_nid].style;
	var _cn = 'wide_style_' + _style + (_enabled ? ' wide_enabled' : ' wide_disabled');
	switch(_style){
		case 'swhite':
		case 'sblack':
		case 'xwhite':
		case 'xblack':
			_cn += ' wide_minui';
			break;
	}
	return(_cn);
}



// montar HTML interno do titulo (titulo + subtitulo opcional)
function wide_title_html(_nid){
	var _t = wide_list[_nid].title;
	var _s = wide_list[_nid].subtitle;
	if('string'==typeof(_s) && _s!=''){
		return '<span class="wide_title_text">'+_t+'</span><span class="wide_subtitle">'+_s+'</span>';
	}
	return _t;
}

// construir HTML de schema da janela 
function wide_get_wide_schema(_nid){

	// medidas de diferenca por estilo de janela
	var _offs = wide_style_metric(_nid);

	// variaveis da janela referenciadas aqui
	var _sid = wide_list[_nid].sid;
	var _width = wide_list[_nid].width;
	var _height = wide_list[_nid].height;
	var _resizable = wide_list[_nid].resizable;
	var _drag = wide_list[_nid].drag;
	var _top = wide_list[_nid]._top;
	var _left = wide_list[_nid]._left;
	var _style = wide_list[_nid].style;
	var _domid = wide_list[_nid].domid;
	var _blocklayerid = wide_list[_nid].blocklayerid;
	var _title = wide_list[_nid].title;
	var _icon = wide_list[_nid].icon;
	
	var _closeable = wide_list[_nid].closeable;
	var _minimize = wide_list[_nid].minimize;
	var _maximize = wide_list[_nid].maximize;

	var _scroll = wide_list[_nid].scroll;

	var _wstyle = wide_list[_nid].wstyle;
	var _bstyle = wide_list[_nid].bstyle;

	// distanciamento padrao do tema
	var _offwidth = wide_list[_nid].offset_width;
	var _offheight = wide_list[_nid].offset_height;

	var _ico_id =  wide_list[_nid]._ico_id;		// icone da janela
	var _mr_id =  wide_list[_nid]._mr_id;		// icone da janela
	var _close_id =  wide_list[_nid]._close_id;		// icone da janela
	var _title_id =  wide_list[_nid]._title_id;		// icone da janela

// ---------------------------------------------------------------------------------------
	// ids de tags controlaveis


	var html = '';
	var style_position = "top:" + (_top) + "px;left:" + (_left) + "px;";
	var drag_flag=' wide_noselect';
	var resize_flag=' wide_noselect';
	var resize_drag=0;
	var _icon_flag = '';
	if(_icon!='') _icon_flag = ' '+_icon;

	// suporte a resize 
	if(_resizable) resize_flag=' resizable ' + _nid;
	// suporte a drag-and-drop 
	if(_drag) drag_flag=' dragable ' + _nid;
	// quando resize ausente e drag presente, transformar resize em dragable 
	if(!_resizable && _drag) resize_flag=' dragable ' + _nid;

	// prototipo html da janela
	var _hproto = 1;
	switch(_style){
		case 'thing': 
			_hproto = 3; break;
		default:
			break;
	}

	// estilo meebo 
	if(_hproto==1){
		var style_size_offset = "width:" + (_width+_offwidth) + "px;height:" + (_height+_offheight) + "px;";
		var style_size_content = "width:" + (_width) + "px;height:" + (_height) + "px;";

		// tabela de moldagem
		html = '<table id="wide_table_' + _sid + '" class="wide_titledrag" style="'+style_size_offset+'" border="0" cellpadding="0" cellspacing="0">';
		html += '<tr class="first_row' + drag_flag + '">';
			html += '<td class="first_row_left'+drag_flag+'"></td>';
			html += '<td class="first_row_center'+drag_flag+'"></td>';
			html += '<td class="first_row_right'+drag_flag+'"></td>';
		html += '</tr>';
		// TITULO 
		html += '<tr class="title_row' + drag_flag + '">';
			html += '<td class="title_row_left'+drag_flag+'">&nbsp;<br></td>';
			html += '<td class="title_row_center'+drag_flag+'">';
			//html += '<div class="wide_icon sm-wide'+drag_flag+' ' + _icon + '" onclick="wide_event('+_nid+', '+"'oniconclick'"+')"';

			html += '<div id="'+_ico_id+'" class="wide_icon'+drag_flag+' ' + wide_list[_nid].icon_class + '" onclick="return wide_icon_click(' + _nid +')"';
			if(_closeable) html += ' ondblclick="return wide_icon_dblclick(' + _nid + ')"';
			html += '></div>';

			// titulo
			html += 	'<div class="wide_title'+drag_flag+'" id="'+_title_id+'">'+wide_title_html(_nid)+'</div>';

			// botao minimizar
			if(_minimize){
				html += 	'<button id="'+_mr_id+'" class="wide_minimize_btn" href="#" onclick="return wide_minimize_or_restore(' + _nid + ')"></button>';
			}

			// botao fechar
			if(_closeable){
				html += '<button id="'+_close_id+'" class="wide_close_btn" href="#" onclick="return wide_close(' + _nid + ')"></button>';		
			}else{
				html += '<div id="'+_close_id+'" class="wide_close_btn_off"></div>';
			}

			html += '</td>';
			html += '<td class="title_row_right'+drag_flag+'"></td>';
		html += "</tr>";

		// linha espacadora superior
		html += '<tr id="wide_trow_'+_nid+'_1" class="middle_row">';
		html += 	'<td class="middle_row_left' + drag_flag + '" style="height:4px;"></td>';
		html += 	'<td class="middle_row_center' + drag_flag + '"></td>';
		html += 	'<td class="middle_row_right' + drag_flag + '"></td>';
		html += '</tr>';

		html += '<tr id="wide_trow_'+_nid+'_2" class="middle_row">';
		html += 	'<td class="middle_row_left' + drag_flag + '">&nbsp;<br></td>';
		html += 	'<td class="middle_row_center" valign="top">';
		html += 		'<div id="' + _blocklayerid + '" class="wide_blocklayer" style="display:none;"></div>';
		var _body_cls = (_scroll ? 'wide_content' : 'wide_content_noscroll');
		if(wide_list[_nid].layout!='') _body_cls += ' wide_layout_'+wide_list[_nid].layout;
		html += 		'<div id="' + _domid + '" class="'+_body_cls+'" style="position:relative;'+style_size_content+_bstyle+'">';
		html += 		wide_list[_nid].html;
		html += 		'</div>';
		html += 	'</td>';
		html += 	'<td class="middle_row_right' + resize_flag + '">&nbsp;<br></td>';
		html += '</tr>';
		html += '<tr id="wide_trow_'+_nid+'_3" class="bottom_row">';
		html += 	'<td class="bottom_row_left' + drag_flag + '">&nbsp;<br></td>';
		html += 	'<td class="bottom_row_center' + drag_flag + '">&nbsp;<br></td>';
		html += 	'<td class="bottom_row_right' + drag_flag + '">&nbsp;<br></td>';
		html += '</tr>';
		html += "</table>";

		if(_resizable) html += '<div id="wide_trow_'+_nid+'_4" class="wide_handle' + resize_flag + '" id="wide_handle_'+_sid+'">';
		
	}

	// estilos invertidos (barra inferior)
	if(_hproto==3){
		var style_size_offset = "width:" + (_width+_offwidth) + "px;height:" + (_height+_offheight) + "px;";
		var style_size_content = "width:" + (_width) + "px;height:" + (_height) + "px;";

		// tabela de moldagem
		html = '<table id="wide_table_' + _sid + '" class="wide_titledrag wide_table" style="'+style_size_offset+'" border="0" cellpadding="0" cellspacing="0">';

		// Linha do conteudo
		html += '<tr id="wide_trow_'+_nid+'_2" class="middle_row">';
		html += 	'<td class="middle_row_center" valign="top" colspan="3" style="'+_bstyle+'">';
		html += 		'<div id="' + _blocklayerid + '" class="wide_blocklayer" style="display:none;"></div>';

			// Div do conteudo
			var _body_cls = (_scroll ? 'wide_content' : 'wide_content_noscroll');
		if(wide_list[_nid].layout!='') _body_cls += ' wide_layout_'+wide_list[_nid].layout;
		html += 		'<div id="' + _domid + '" class="'+_body_cls+'" style="position:relative;'+style_size_content+_bstyle+'">';
			html += 		wide_list[_nid].html;
			html += 		'</div>';

		html += 	'</td>';
		html += '</tr>';

		// TITULO 
		html += '<tr class="title_row' + drag_flag + '">';
			html += '<td class="title_row_title'+drag_flag+'" colspan="3" style="position: relative;">';

			// botao fechar
			if(_closeable){
				html += '<button id="'+_close_id+'" class="wide_close_btn" href="#" onclick="return wide_close(' + _nid + ')"></button>';		
			}else{
				html += '<div id="'+_close_id+'" class="wide_close_btn_off"></div>';
			}

			// titulo
			//+html += 	'<div class="wide_title'+drag_flag+'" id="'+_title_id+'">'+_title+'</div>';
			html += 	'<div class="wide_title'+drag_flag+'" id="'+_title_id+'">'+_title+'</div>';

			// Icone de redimensionar janela
			if(_resizable) html += '<div id="wide_trow_'+_nid+'_4" class="wide_handle' + resize_flag + '" id="wide_handle_'+_sid+'">';


			html += '</td>';
		html += "</tr>";
		html += '</table>';

		
	}
	
	return(html);
}


// criar janela, colocar em ordem composicao 
function wide_create_xwindow(_nid){

	// obter tamanho da tela
	var _screen = wide_getscenario();
	var _on_jail = 1;

	// calcular posicao padrao
	// x - metade da tela menos metade da janela
	// y - metade da tela menos metade da janela, ajustar 1/7 para cima para melhorar visao
	var __x = ( (_screen.width / 2) - (wide_list[_nid].width / 2));
	var __y = ( (_screen.height / 2) - (wide_list[_nid].height / 2)) - (_screen.height / 7);
	if(__x < 10) __x = 10;
	if(__y < 10) __y = 10;

	// stdlib.logit("wide_create_xwindow() boot - width="+_screen.width+" height="+_screen.height+" __x="+__x+" __y="+__y);

	// medidas de diferenca por estilo de janela
	var _offs = wide_style_metric(_nid);

	// em caso de janela construida com porcentagem, deve-se decrementar os offsets do tamanho inicial
	// antes dos calculos de posicionamento
	if(wide_list[_nid]._sizeperc){
		// tamanho de off-set seguro
		var _diff_width = 6;
		var _diff_height = 6;
		
		// largura
		if(wide_list[_nid].width) wide_list[_nid].width -= (_offs.width + _diff_width);
		if(wide_list[_nid].min_width) wide_list[_nid].min_width -= (_offs.width + _diff_width);
		if(wide_list[_nid].max_width) wide_list[_nid].max_width -= (_offs.width + _diff_width);
		
		// algura
		if(wide_list[_nid].height) wide_list[_nid].height -= _offs.height;
		if(wide_list[_nid].min_height) wide_list[_nid].min_height -= (_offs.height + _diff_height);
		if(wide_list[_nid].max_height) wide_list[_nid].max_height -= (_offs.height + _diff_height);
	}
	

	// analise de posicionamento
	//stdlib.logit("POSITION="+wide_list[_nid].position);
	switch(wide_list[_nid].position){
		case 'tl': case 'top-left':
			// topo a esquerda
			__x = wide_global.offset_left + _offs.width;
			__y = wide_global.offset_top + _offs.height;
			break;
		case 'tr': case 'top-right':
			// topo a direita
			__x = _screen.width - wide_list[_nid].width - wide_global.offset_right - _offs.width;
			__y = wide_global.offset_top + _offs.height;
			break;
		case 'tc': case 'top-center':
			// no topo centralizado
			__y = wide_global.offset_top + _offs.height;
			break;
		case 'ml': case 'l': case 'middle-left': case 'left':
			// meio da tela a esquerda
			
			// alinhar a direita
			__x = wide_global.offset_left + _offs.width;
			
			// colocar em meia altura
			__y = (_screen.height/2) - (wide_list[_nid].height/2);
		
			break;
		case 'mr': case 'r': case 'middle-right': case 'right':
			// meio da tela a direita
			// alinhar a direita
			__x = _screen.width - wide_list[_nid].width - wide_global.offset_right - _offs.width;
			// colocar em meia altura
			__y = (_screen.height/2) - (wide_list[_nid].height/2);

			break;
		case 'bl': case 'bottom-left':
			// em baixo a esquerda
			__x = wide_global.offset_left + _offs.width;
			__y = _screen.height - wide_list[_nid].height - wide_global.offset_bottom - _offs.height;
			break;
		case 'br': case 'bottom-right':
			// em baixo a direita
			__x = _screen.width - wide_list[_nid].width - wide_global.offset_right - _offs.width;
			__y = _screen.height - wide_list[_nid].height - wide_global.offset_bottom - _offs.height;
			break;
		case 'mm': case 'center': case 'c':
			// meio exato, padrao de X e Y
			break;

		case 'free':
			// posicionamento livre de offset, especificado no x/y livre
			_on_jail = 0;
			break;

		default:
			// analisar se X e Y foram especificados
			if('number'==typeof(wide_list[_nid].x)) __x = wide_list[_nid].x;
			if('number'==typeof(wide_list[_nid].y)) __y = wide_list[_nid].y;
		//case 'mm': case 'center': case 'c':
		// meio exato, padrao de X e Y
		//	break;
	}

	// impedir x e y inferiores ao offset global
	if(_on_jail){
		if(__y < wide_global.offset_top) __y = wide_global.offset_top;
		if(__x < wide_global.offset_left) __x = wide_global.offset_left;
	}else{
		// posicionamento livre
		__x = wide_list[_nid].x;
		__y = wide_list[_nid].y;
	}

	// salvar posicao padrao na janela
	wide_list[_nid]._top = __y;
	wide_list[_nid]._left = __x;

	// stdlib.logit("wide_create_xwindow("+_nid+") _top="+wide_list[_nid]._top+" _left="+wide_list[_nid]._left+" offset_top="+wide_global.offset_top+" offset_left="+wide_global.offset_left+' position='+wide_list[_nid].position+' _on_jail='+_on_jail);


	// se repetir posicão da ultima janela, incrementar para nao sobrepor totalmente 
	//if(wide_list[_nid]._top == wide_global.last_top) wide_list[_nid]._top += 20;
	//if(wide_list[_nid]._left == wide_global.last_left) wide_list[_nid]._left += 20;

	// salvar ultima posicao automatica para nao colocar exatamente em cima na proxima vez 
	wide_global.last_top = wide_list[_nid]._top;
	wide_global.last_left = wide_list[_nid]._left;

	// salvar diferencas de tamanho do estilo para referencia futura
	wide_list[_nid].offset_width = _offs.width;
	wide_list[_nid].offset_height = _offs.height;

	// html de loading padrao (apenas quando nao ha onload procedural montando o conteudo)
	if(wide_list[_nid].html=='' && 'function'!=typeof(wide_list[_nid].onload)) wide_list[_nid].html = wide_blank_content(_nid);

	// criar html de extrutura de janela 
	return(wide_get_wide_schema(_nid));
}

// conteudo padrao de janela vazia 
function wide_blank_content(_nid){
	var _icon = stdlib.icon_class('gif-wait-gray', 'sm');
	return('<div style="position:absolute;top:50%;left:50%;width:30px;min-width:20px;margin-left:-8px;margin-top:-8px;height:20px;line-height:20px;background-repeat:no-repeat;padding:0px;" class="'+_icon+'"></div>');
}




