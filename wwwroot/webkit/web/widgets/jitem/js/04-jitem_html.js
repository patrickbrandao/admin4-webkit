// construtores de partes HTML 

// obter informacoes sobre estilo de janela e medidas para correçoes 
function jitem_style_metric(_nid){
	var _metrics = {
		top: 0,		// espaco entre topo real e topo do conteudo
		left: 0,
		right: 0,
		bottom: 0,
		width: 0,
		height: 0
	};
	var _style = jitem_list[_nid].style;

	return(_metrics);

	//**************************** REMOVER:

	// padrao
	_metrics.width = 16;
	_metrics.height = 42;

	switch(_style){
		case 'xmim':
		case 'wmim':
			_metrics.width = 15;
			_metrics.height = 10;
			break;
		case 'thing':
			_metrics.width = 2;
			_metrics.height = 26;
			break;
	}
	return(_metrics);
}



// construir HTML de schema da janela 
function jitem_get_jitem_schema(_nid){

	// medidas de diferenca por estilo de janela
	var _offs = jitem_style_metric(_nid);

	// variaveis da janela referenciadas aqui
	var _sid = jitem_list[_nid].sid;
	var _width = jitem_list[_nid].width;
	var _height = jitem_list[_nid].height;
	var _resizable = jitem_list[_nid].resizable;
	var _drag = jitem_list[_nid].drag;
	var _top = jitem_list[_nid]._top;
	var _left = jitem_list[_nid]._left;
	var _style = jitem_list[_nid].style;
	var _domid = jitem_list[_nid].domid;
	var _blocklayerid = jitem_list[_nid].blocklayerid;
	var _title = jitem_list[_nid].title;
	var _icon = jitem_list[_nid].icon_class;
	
	var _closeable = jitem_list[_nid].closeable;
	var _minimize = jitem_list[_nid].minimize;
	var _maximize = jitem_list[_nid].maximize;

	var _scroll = jitem_list[_nid].scroll;

	var _wstyle = jitem_list[_nid].wstyle;
	var _bstyle = jitem_list[_nid].bstyle;

	// distanciamento padrao do tema
	var _offwidth = jitem_list[_nid].offset_width;
	var _offheight = jitem_list[_nid].offset_height;

	var _ico_id =  jitem_list[_nid]._ico_id;		// icone da janela
	var _mr_id =  jitem_list[_nid]._mr_id;		// icone da janela
	var _close_id =  jitem_list[_nid]._close_id;		// icone da janela
	var _title_id =  jitem_list[_nid]._title_id;		// icone da janela

// ---------------------------------------------------------------------------------------
	// ids de tags controlaveis


	var html = '';
	var style_position = "top:" + (_top) + "px;left:" + (_left) + "px;";
	var drag_flag=' jitem_noselect';
	var resize_flag=' jitem_noselect';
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
		case 'xmim': 
		case 'wmim': 
			_hproto = 2; break;
		case 'thing': 
			_hproto = 3; break;
		default:
			break;
	}

	var style_size_content = "width:" + (_width) + "px;height:" + (_height) + "px;";

	// construir conteudo do item
	html += 		'<div id="' + _domid + '" class="jitem_content'+ (_scroll? '': ' noscroll') +'" style="position:relative;'+style_size_content+'">';
	html += 		jitem_list[_nid].html;
	html += 		'</div>';
	return html;

}


// criar janela, colocar em ordem composicao 
function jitem_create_xwindow(_nid){

	// obter tamanho da tela
	var _screen = jitem_getscenario();
	var _on_jail = 1;

	// calcular posicao padrao
	// x - metade da tela menos metade da janela
	// y - metade da tela menos metade da janela, ajustar 1/7 para cima para melhorar visao
	var __x = ( (_screen.width / 2) - (jitem_list[_nid].width / 2));
	var __y = ( (_screen.height / 2) - (jitem_list[_nid].height / 2)) - (_screen.height / 7);
	if(__x < 10) __x = 10;
	if(__y < 10) __y = 10;

	// stdlib.logit("jitem_create_xwindow() boot - width="+_screen.width+" height="+_screen.height+" __x="+__x+" __y="+__y);

	// medidas de diferenca por estilo de janela
	var _offs = jitem_style_metric(_nid);

	// em caso de janela construida com porcentagem, deve-se decrementar os offsets do tamanho inicial
	// antes dos calculos de posicionamento
	if(jitem_list[_nid]._sizeperc){
		// tamanho de off-set seguro
		var _diff_width = 6;
		var _diff_height = 6;
		
		// largura
		if(jitem_list[_nid].width) jitem_list[_nid].width -= (_offs.width + _diff_width);
		
		// algura
		if(jitem_list[_nid].height) jitem_list[_nid].height -= _offs.height;
	}
	

	// analise de posicionamento
	//stdlib.logit("POSITION="+jitem_list[_nid].position);
	switch(jitem_list[_nid].position){
		case 'tl': case 'top-left':
			// topo a esquerda
			__x = jitem_global.offset_left + _offs.width;
			__y = jitem_global.offset_top + _offs.height;
			break;
		case 'tr': case 'top-right':
			// topo a direita
			__x = _screen.width - jitem_list[_nid].width - jitem_global.offset_right - _offs.width;
			__y = jitem_global.offset_top + _offs.height;
			break;
		case 'tc': case 'top-center':
			// no topo centralizado
			__y = jitem_global.offset_top + _offs.height;
			break;
		case 'ml': case 'l': case 'middle-left': case 'left':
			// meio da tela a esquerda
			
			// alinhar a direita
			__x = jitem_global.offset_left + _offs.width;
			
			// colocar em meia altura
			__y = (_screen.height/2) - (jitem_list[_nid].height/2);
		
			break;
		case 'mr': case 'r': case 'middle-right': case 'right':
			// meio da tela a direita
			// alinhar a direita
			__x = _screen.width - jitem_list[_nid].width - jitem_global.offset_right - _offs.width;
			// colocar em meia altura
			__y = (_screen.height/2) - (jitem_list[_nid].height/2);

			break;
		case 'bl': case 'bottom-left':
			// em baixo a esquerda
			__x = jitem_global.offset_left + _offs.width;
			__y = _screen.height - jitem_list[_nid].height - jitem_global.offset_bottom - _offs.height;
			break;
		case 'br': case 'bottom-right':
			// em baixo a direita
			__x = _screen.width - jitem_list[_nid].width - jitem_global.offset_right - _offs.width;
			__y = _screen.height - jitem_list[_nid].height - jitem_global.offset_bottom - _offs.height;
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
			if('number'==typeof(jitem_list[_nid].x)) __x = jitem_list[_nid].x;
			if('number'==typeof(jitem_list[_nid].y)) __y = jitem_list[_nid].y;
		//case 'mm': case 'center': case 'c':
		// meio exato, padrao de X e Y
		//	break;
	}

	// impedir x e y inferiores ao offset global
	if(_on_jail){
		if(__y < jitem_global.offset_top) __y = jitem_global.offset_top;
		if(__x < jitem_global.offset_left) __x = jitem_global.offset_left;
	}else{
		// posicionamento livre
		__x = jitem_list[_nid].x;
		__y = jitem_list[_nid].y;
	}

	// salvar posicao padrao na janela
	jitem_list[_nid]._top = __y;
	jitem_list[_nid]._left = __x;

	// stdlib.logit("jitem_create_xwindow("+_nid+") _top="+jitem_list[_nid]._top+" _left="+jitem_list[_nid]._left+" offset_top="+jitem_global.offset_top+" offset_left="+jitem_global.offset_left+' position='+jitem_list[_nid].position+' _on_jail='+_on_jail);


	// se repetir posicão da ultima janela, incrementar para nao sobrepor totalmente 
	//if(jitem_list[_nid]._top == jitem_global.last_top) jitem_list[_nid]._top += 20;
	//if(jitem_list[_nid]._left == jitem_global.last_left) jitem_list[_nid]._left += 20;

	// salvar ultima posicao automatica para nao colocar exatamente em cima na proxima vez 
	jitem_global.last_top = jitem_list[_nid]._top;
	jitem_global.last_left = jitem_list[_nid]._left;

	// salvar diferencas de tamanho do estilo para referencia futura
	jitem_list[_nid].offset_width = _offs.width;
	jitem_list[_nid].offset_height = _offs.height;

	// html de loading padrao 
	// if(jitem_list[_nid].html=='') jitem_list[_nid].html = jitem_blank_content(_nid);

	// criar html de extrutura de janela 
	return(jitem_get_jitem_schema(_nid));
}




