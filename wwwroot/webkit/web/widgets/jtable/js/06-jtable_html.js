// geradores de HTML para partes do grid


	/* html de loading */
	function jtable_html_loading(_nid){
		return "<div class='jtable_loader "+stdlib.icon_class(jtable_list[_nid].loading_icon, 'sm')+"'></div>";
	}

	// construir colunas do grid
	function jtable_build_schema(_nid){
		var _jhtml = '';

		// sincronizar colunas
		jtable_sync_cols(_nid);

		var _colscount = stdlib.toint(jtable_list[_nid].cols_count);


		// cabecalho
		_jhtml+='<table width="100%">';
		_jhtml+='<thead id="'+jtable_list[_nid].thead_id+'_thead">';
		_jhtml+='<tr>';
		if(jtable_list[_nid].show_selector){
			_jhtml+='<td class="selector" onclick="jtable_onselclick('+_nid+');">';
			_jhtml+='<span id="'+jtable_list[_nid].selector_id+'" class="jtable_selector"></span></td>';
			_colscount++;
		}
		// colunas
		for(var _col_idx in jtable_list[_nid].cols){
			var _col =jtable_list[_nid].cols[_col_idx];
			var _style = '';
			var _col_hid = _col.header_id;
			var _col_hid_dir = _col.header_dir_id;

			// nao processar coluna invisivel
			if(!_col.visible) continue;

			var _icon = _col.icon;
			var _show_label = _col.show_label;
			if(_col.align!='left')
				_style += 'text-align:'+_col.align+';';

			if(_col.width)
				_style+='min-width:'+stdlib.parse_style_size(_col.width)+';width:'+stdlib.parse_style_size(_col.width)+';';

			if(_col.nowrap)
				_style+='white-space:nowrap;';

			_jhtml+='<th style="'+_style+'" onclick="jtable_onheaderclick('+_nid+', '+"'"+_col_idx+"'"+');" id="'+_col_hid+'">';


			// celula do cabecalho, marcador de ordenacao asc/desc
			_jhtml+='<span id="'+_col_hid_dir+'" class="jtable_header_cel">';

			if(_icon!=''){
				if(_show_label){
					_jhtml+='<span class="jtable_header_text jtable_icon '+stdlib.icon_class(_icon, jtable_list[_nid].icon_prefix)+'">'+_col.label+'</span>';
				}else{
					_jhtml+='<span class="jtable_header_text jtable_icon_nolabel '+stdlib.icon_class(_icon, jtable_list[_nid].icon_prefix)+'"></span>';
				}
			}else{
				_jhtml+='<span class="jtable_header_text">'+_col.label+'</span>';
			}
			// fim celula de cabecalho
			_jhtml+='</span>';

			_jhtml+='</th>';
		}
		_jhtml+='</tr>';
		_jhtml+='</thead>';

		// corpo
		_jhtml+='<tbody id="'+jtable_list[_nid].tbody_id+'">';

		// mensagem de loading por padrao
		_jhtml+='<tr class="jtable_line_loading">';
		_jhtml+='<td class="jtable_cel_loading" colspan="'+_colscount+'">';

		//_jhtml += "<div class='jtable_loader sm-load-content'>";
		//_jhtml += "</div>";
		_jhtml += jtable_html_loading(_nid);

		_jhtml+='</td>';
		_jhtml+='</tr>';

		_jhtml+='</tbody>';

        // rodape
        //if('object'==typeof(ftable_list[_nid].foots)){
                _jhtml+='<tfoot id="'+jtable_list[_nid].tfoot_id+'">';

                _jhtml+="<tr class='jtable_foot_tr'>";

                	var _lookfoot_ = 0;

                    // colunas
                    for(var _col_idx in jtable_list[_nid].cols){
                    		_lookfoot_++;
                            var _col =jtable_list[_nid].cols[_col_idx];
                            var _style = 'border-top: 1px dotted #D5D5D5; background-color: #EFEFEF; border-collapse: 0;';
                            var _col_fid = _nid+'_foot_'+_col_idx;

        	               	if(jtable_list[_nid].show_selector && _lookfoot_ <= 1){
				
	    		                _jhtml+='<td style="'+_style+'" >';
	                        	_jhtml+='<div id="show_selector_'+_col_fid+'"></div>';
	                    		_jhtml+='</td>';
	               			} 	


                            // nao processar coluna invisivel
                            if(!_col.visible) continue;

                            if(_col.align!='left') _style += 'text-align:'+_col.align+';';

                            //_jhtml+="<td class='jtable_foot'>";
                            _jhtml+='<td style="'+_style+'" >';
                                  // conteudo
                                _jhtml+='<div id="'+_col_fid+'"></div>';
                            _jhtml+='</td>';
                    }

                _jhtml+='</tr>';
                _jhtml+='</tfoot>';
        //}       
		_jhtml+='</table>';



		stdlib.set_html(jtable_list[_nid].domid,_jhtml);
	}

	/* ativar/desativar gif de loading */
	function jtable_gloading(_nid, _load_status){
		//stdlib.logit("Put loading");
		if(_load_status){
			// adicionar smui-loader ao selector
			stdlib.css(jtable_list[_nid].selector_id, 'jtable_selector smui-loader');
		}else{
			// remover smui-loader ao selector
			stdlib.css(jtable_list[_nid].selector_id, 'jtable_selector');
		}
	}




        // funcao para trata paginacao
        function jtable_go_page(_nid, __pag){
                if('object'!=typeof(jtable_list[_nid])) return;

                var _jhtml = '';

                    stdlib.logit("__pag = "+__pag);
                    stdlib.logit("_nid = "+_nid);


                    if (__pag == "-1"){
                        jtable_list[_nid].current_page--; // decrementa pagina
                        if (jtable_list[_nid].current_page < 1) jtable_list[_nid].current_page = 1; // garante pagina minima

                               if(jtable_list[_nid].current_page > 10){

                                    _jhtml +='<ul class="jtable_pages">';
                                    _jhtml +='<li class="next" ><a href="#" onclick="jtable_go_page('+_nid+',-1)"><<</a></li>';
                                        for(var _p = jtable_list[_nid].current_page - 10; _p <= jtable_list[_nid].tpages; _p++){
                                              if (_p > jtable_list[_nid].current_page) continue;
                                            _jhtml +='<li id="'+jtable_list[_nid].tpag_id+'_'+_p+'"  ><a href="#" onclick="jtable_go_page('+_nid+','+_p+')">'+_p+'</a></li>';

                                        }
                                    _jhtml +='<li class="next" ><a href="#" onclick="jtable_go_page('+_nid+',0)">>></a></li>';
                                    _jhtml +='</ul><br/>';

                                    // preenche DOM
                                    stdlib.set_html(jtable_list[_nid].tpag_id,_jhtml);
                               }


                    }else if (__pag == "0"){
                        jtable_list[_nid].current_page++; // incrementa pagina

                        if (jtable_list[_nid].current_page > jtable_list[_nid].tpages) // garante pagina maxima
                                    jtable_list[_nid].current_page = jtable_list[_nid].tpages;


                               if(jtable_list[_nid].current_page > 10){

                                    _jhtml +='<ul class="jtable_pages">';
                                    _jhtml +='<li class="next" ><a href="#" onclick="jtable_go_page('+_nid+',-1)"><<</a></li>';
                                        for(var _p = jtable_list[_nid].current_page; _p <= jtable_list[_nid].tpages; _p++){
                                              if (_p > jtable_list[_nid].current_page+10) continue;
                                            _jhtml +='<li id="'+jtable_list[_nid].tpag_id+'_'+_p+'"  ><a href="#" onclick="jtable_go_page('+_nid+','+_p+')">'+_p+'</a></li>';

                                        }
                                    _jhtml +='<li class="next" ><a href="#" onclick="jtable_go_page('+_nid+',0)">>></a></li>';
                                    _jhtml +='</ul><br/>';

                                    // preenche DOM
                                    stdlib.set_html(jtable_list[_nid].tpag_id,_jhtml);

                               }



                    }else{
                        //navega no conjunto de paginas atual
                        jtable_list[_nid].current_page = __pag;
                    }


                    // retira class de ativo
                    for(var _p = 1; _p <= jtable_list[_nid].tpages; _p++) stdlib.css(jtable_list[_nid].tpag_id+'_'+_p,'');

                    // colova class de ativo class de ativo
                    stdlib.css(jtable_list[_nid].tpag_id+'_'+jtable_list[_nid].current_page,'pages_active');


                    // debug
                    stdlib.logit("jtable_list[_nid].current_page = "+jtable_list[_nid].current_page);

        }