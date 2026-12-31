/*

	construcao de menu

*/

function jmainmenu_build(_nid){
	
	
	var _sid = jmainmenu_list[_nid].sid;

	// estilo unico suportado: like
	var _html = '<ul>';

	// montar menu mestre
	var _idx;
	var _c = 0;
	var _a = stdlib.rrandom(0,6);
	for(_idx in jmainmenu_list[_nid].root_menu){
		var _opt = jmainmenu_list[_nid].root_menu[_idx];
		var _opt_html = '';
		var _painel_id = _sid+'_'+_c;

		//stdlib.debug(stdlib.debugobj(_opt), true);

		_opt_html += '<li id="'+_opt.id+'"';
		_opt_html += ' class="jmm_option_item dropbutton jmm_color_'+_opt.color+' '+(_c===110?'jmm_active':'')+'"';
		_opt_html += ' style=""';
		_opt_html += ' onmouseover="jmainmenu_main_event('+_nid+', 2, '+"'"+_idx+"'"+')"';
		_opt_html += ' onmouseout="jmainmenu_main_event('+_nid+', 4, '+"'"+_idx+"'"+')"';
		_opt_html += ' onclick="jmainmenu_main_event('+_nid+', 1, '+"'"+_idx+"'"+')"';
		_opt_html += '>';
		_opt_html += '<a href="#" class="jmm_mainlink">'+_opt.label+'</a>';

		// itens de menu - grupo
		var _root_groups = jmainmenu_groups(_nid, _idx);
		var _g = stdlib.objcount(_root_groups);
		if(!_g) continue;

		// inicio quadrado com conteudo do menu
		_opt_html += '<div class="jmm_dropdownmenu jmm_column_'+_g+'" id="'+_painel_id+'">';

		var _gc = 0; // numero de grupos dentro do menu principal
		var _gidx;
		var _cidx;
		for(_gidx in _root_groups){
			var _gh = _root_groups[_gidx];
			var _ghc = stdlib.objcount(_gh);
			if(!_ghc) continue;

			// classe de posicionamento
			var _cpos = '';
			if(_gc===0){
				_cpos = 'jmm_first';
			}else if(_gc%3==0){
				// primeiro elemento de nova linha
				_cpos = 'jmm_first jmm_newline';
			}
			// ultima coluna da linha (3a coluna ou ultimo item quando ha menos de 3 colunas)
			if(_gc%3==2 || (_gc+1==_g && _g<3)){
				_cpos += (_cpos?' ':'')+'jmm_last';
			}
			// quando for depois do terceiro elemento, significa que esta na segunda ou terceira linha
			// e precisa de espaçamento superior
			if(_gc>2) _cpos += ' jmm_morelines';

			// quando for segunda ou terceira coluna, colocar espaco lateral e linha divisoria
			if(_gc%3!=0) _cpos += ' jmm_more';
			
			// '+(_gc?' jmm_more': (_gc+1==_g?' jmm_last':' jmm_first') )+'
			// inicio do gropo/coluna
			_opt_html += '<div class="jmm_column '+_cpos+'">';
			_opt_html += '<strong class="jmm_title">'+_gh.label+'</strong>';
			_opt_html += '<ul class="jmm_submenu">';		
			var _group_children = jmainmenu_children(_nid, _gidx);
			for(_cidx in _group_children){
				var _ch = _group_children[_cidx];
				var _bef_tag = '';
				var _aft_tag = '';
				_opt_html += '<li id="'+_ch.domid+'">';
				// icone
				var _css = '';
				var _style = '';
				if(_ch.icon){
					_css = 'sm-icon '+stdlib.icon_class(_ch.icon, jmainmenu_list[_nid].icon_prefix);
					_style='padding-left: 22px; background-position: 0px 4px;';
				}
				// Tipo de link pelo 'action'
				switch(_ch.action){
					default:
						_bef_tag += '<a href="#" onclick="jmainmenu_click(';
						_bef_tag += _nid+','+"'"+_cidx+"'";
						_bef_tag += ');" class="'+_css+'" style="'+_style+'">'
						_aft_tag += '</a>'
						break;
					case 'window':
						_bef_tag += '<a href="javascript:window.open(' + "'" + _ch.target + "'" + ');" class="'+_css+'" style="'+_style+'">'
						_aft_tag += '</a>'
						break;
				}
				_opt_html += _bef_tag + _ch.label + _aft_tag;
				// --!--
				
				_opt_html += '</li>';
			}
			_opt_html += '</ul>';

			// fim do grupo/coluna
			_opt_html += '</div>';

			_gc++;
		}

		// fim quadrado com conteudo do menu
		_opt_html += '</div>';
		_opt_html += '</li>';

		_html += _opt_html;
		_c++;
	}

	// jogar menu no palco
	_html += '<ul>';

	
	if(_c){
		stdlib.set_html(jmainmenu_list[_nid]._options_id, _html);
	}else{
		// se nao houver nenhum menu, deveremos descontruir o jmainmenu
		jmainmenu_destroy(_nid);
	}
	

}


// html para loading
function jmainmenu_loading(_nid, _pc){
	var _h = '';
	var _w = 100;
	var _color = '#0AD';

	if(!_pc) _pc = 1;
	if(_pc>100) _pc = 100;

	_a = (100 - _pc);
	_b = (_pc);

	_h +=  '<div id="jmm_a_'+_nid+'" style="margin-left: 30px; position: relative; display: block; width: '+_w+'px; height: 20px; border: 1px solid '+_color+';">';
	_h += '<div id="jmm_b_'+_nid+'" style="position: absolute; width: '+_a+'px; top: 1px; left: 1px; height: 4px; background-color: '+_color+';opacity: 0.5;"></div>';
	_h += '<div id="jmm_c_'+_nid+'" style="position: absolute; width: '+_b+'; top: 6px; left: 1px; bottom: 1px; background-color: '+_color+';opacity: 0.9;" class="jmm_loading"></div>';
	_h += '</div>';
	
	return _h;
}



