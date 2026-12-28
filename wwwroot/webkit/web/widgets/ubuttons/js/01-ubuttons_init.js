/* Biblioteca para montagem de barra de botoes */


	// funcao de inicialização dos eventos e disparo remoto
	function ubuttons(_sid, input_options){

		// importar objeto: propriedades
		if('object'!=typeof(input_options)) input_options = {};
		input_options.sid = _sid;
		var _ubutton = ubuttons_properties(_sid, input_options);
		var _nid = _ubutton.nid;

		// limpar caso atual esteja em uso
		ubuttons_destroy(_nid);

		// stdlib.logit( "ubuttons _sid=" + _sid + " options: " + stdlib.debugobj(stdlib.firstvalue(_ubutton.menu)) );

		// se parent for informado e o domid ainda nao existir, criar container dentro do pai
		if(_ubutton.parent!='' && _ubutton.domid!='' && !stdlib.getdom(_ubutton.domid)){
			var _pdom = stdlib.getdom(_ubutton.parent);
			if(_pdom){
				var _host = document.createElement('div');
				_host.setAttribute('id', _ubutton.domid);
				_pdom.appendChild(_host);
			}
		}

		// caso objeto DOM seja informado, ele precisa existir!
		if(_ubutton.domid!='' && !stdlib.getdom(_ubutton.domid)){
			ubuttons_destroy(_nid);
			return(false);
		}

		// exportar objeto
		ubuttons_list[_nid]=_ubutton; _ubutton = false;

		// construir barra inicial com propriedade menu padrao
		ubuttons_build(_nid);

		// invocar motor de busca remota
		if(ubuttons_list[_nid].loadmethod == 'json'){
			ubuttons_remote_up(_nid);
		}

		return(_nid);
	}

	// Obter propriedade do botao
	function ubuttons_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(ubuttons_list[_nid])) return false;
		var _obj = ubuttons_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		return (_obj[_propertie_name]);
	}


	// Obter objeto do componente
	function ubuttons_component_get(_nid){
		if('object'==typeof(ubuttons_list[_nid])) return ubuttons_list[_nid];
		return false;
	}


	// construir barra de botoes do tema web
	/*
		grid-block = ubuttons_web
		menu = ubuttons_nav
		menu main-menu = ubuttons_list
	*/
	function ubuttons_build_web(_nid){
		var _sid =  ubuttons_list[_nid].sid;	
		// inicio principal
		var _html = '<div onselectstart="return false;" class="ubuttons ubuttons_web" id="'+_sid+'"';
		if(ubuttons_list[_nid].align!='') _html += 'style="text-align: '+ubuttons_list[_nid].align+';';
		_html += '">';

		// container
		_html += '<nav class="ubuttons_nav">';
		// lista
		_html += '<ul class="ubuttons_list">';
		
		// BOTOES!
		var _menu = ubuttons_list[_nid].menu;
		var _bc = 0;
		for(var _bid in _menu){
			var _opt = _menu[_bid];
			_opt = ubuttons_button_properties(_bid, _opt, _sid);

			// ordem na lista (primeiro, ultimo, etc...)
			_bc++;
			var _class_number = 'ubutton_item'+(_bc);
			if(_bc==1){
				_class_number += ' ubutton_first';
			}else if(_bc && _bc == ubuttons_list[_nid].count){
				_class_number += ' ubutton_last';
			}

			// exportar objeto sanatizado
			ubuttons_list[_nid].menu[_bid] = _opt;
			
			/* construir botao */
			var _action = '';
			var _keypress = 'return ubuttons_keypress('+_nid+', '+"'"+ _bid +"'"+', this, event);';
			var _keyup = 'return ubuttons_keyup('+_nid+', '+"'"+ _bid +"'"+', this, event);';
			var _blur = 'return ubuttons_blur('+_nid+', '+"'"+ _bid +"'"+');';
			var _focus = 'return ubuttons_focus('+_nid+', '+"'"+ _bid +"'"+');';
			if(_opt.url!=''){
				_action = "window.open('"+_opt.url+"');";
			}else{
				_action = 'ubuttons_click('+_nid+', '+"'"+ _bid +"'"+'); return false;';
			}
			
			// status
			var _click = true;
			var _status;
			switch(ubuttons_list[_nid].status){
				case true: _status = 'enabled'; break;
				case false: _status = 'disabled'; _click = false; break;
				default:
				case -1:
					_status = _opt.status;
					switch(_status){
						case 'enabled': case 'default': case 'cancel': break;
						case 'disabled': case false: case 0: _status = 'disabled'; _click = false; break;
						default: _status = 'enabled';
					}
					break;
			}
			if(!_click) _action = '';
	
			// icone
			var _icon = '';
			// (mantido como antes: sem espaco, o rotulo fica com a classe "ubutton_labelubutton_icon")
			if(_opt.icon!='') _icon = 'ubutton_icon '+stdlib.icon_class(_opt.icon, ubuttons_list[_nid].icon_prefix);
			
			// unit - start
			_html += '<li class="ubutton_unit '+_class_number+' ubutton_'+_status+'" id="'+_opt.domid+'" onclick="'+_action+'" onkeypress="'+_keypress+'" onkeyup="'+_keyup+'" onblur="'+_blur+'" onfocus="'+_focus+'" title="'+_opt.description+'">';
				_html += '<span class="ubutton_extra">';
					_html += '<span class="ubutton_label'+_icon+'">'+_opt.label+'</span>';
				_html += '</span>';
			_html += '</li>';
		}
		
		// fim lista
		_html += '</ul>';
		// fim container
		_html += '</nav>';
		// fim principal
		_html += '</div>';
		stdlib.set_html(ubuttons_list[_nid].domid, _html);

		return;	
	}

	// estilo card: textos (label + subtitle) e rodape de acao (footer_icon + footer)
	function ubuttons_card_content(_opt, _icon_prefix){
		var _html = '';
		if(_opt.label!='' || _opt.subtitle!=''){
			_html += '<span class="ubutton_text">';
			if(_opt.label!='') _html += '<span class="ubutton_label">'+_opt.label+'</span>';
			if(_opt.subtitle!='') _html += '<span class="ubutton_subtitle">'+_opt.subtitle+'</span>';
			_html += '</span>';
		}
		var _has_icon = ('string'==typeof(_opt.footer_icon) && _opt.footer_icon!='');
		if(_opt.footer!='' || _has_icon){
			_html += '<span class="ubutton_footer">';
			if(_has_icon){
				var _mask = ubuttons_icon_is_svg(_opt.footer_icon, _icon_prefix);
				_html += '<span class="ubutton_footer_icon '+stdlib.icon_class(_opt.footer_icon, _icon_prefix, _mask)+'"></span>';
			}else if(_opt.footer_icon!==false){
				_html += '<span class="ubutton_footer_icon ubutton_footer_arrow"></span>';
			}
			if(_opt.footer!='') _html += '<span>'+_opt.footer+'</span>';
			_html += '</span>';
		}
		return _html;
	}

	// estilo cult: abrir linha de azulejos (_enter = com entrada em cascata)
	function ubuttons_cult_row(_row, _enter){
		return '<div class="cult_row"'+(_enter ? ' style="animation-delay: '+(100 + _row*80)+'ms;"' : '')+'>';
	}

	// construir barra de botoes
	function ubuttons_build(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		
		// ajustar contagem de itens no menu
		ubuttons_list[_nid].count = stdlib.objcountobj(ubuttons_list[_nid].menu);
		
		// construcao especial para estilo 'web'
		if(ubuttons_list[_nid].style=='web'){
			ubuttons_build_web(_nid);
			return;
		}

		// construcao convencional!!
		var _tag = 'button';
		var _html = "";

		var _is_minui = ubuttons_is_minui(ubuttons_list[_nid].style);
		var _is_card = ubuttons_is_card(ubuttons_list[_nid].style);
		var _wrap_cls = 'ubuttons '+ubuttons_style_class(ubuttons_list[_nid].style);
		if(_is_card && ubuttons_list[_nid].align!='') _wrap_cls += ' card_align_'+ubuttons_list[_nid].align;
		// estilo cult: linhas e entrada em cascata (so' na primeira montagem com botoes,
		// para nao repetir a cada mudanca de status ou atualizacao remota)
		var _is_cult = ubuttons_is_cult(ubuttons_list[_nid].style);
		var _rows = (_is_cult ? ubuttons_list[_nid].rows : []);
		var _row = 0;
		var _col = 0;
		var _enter = (_is_cult && ubuttons_list[_nid].animate && !ubuttons_list[_nid].entered && ubuttons_list[_nid].count > 0);
		if(_enter) ubuttons_list[_nid].entered = true;
		if(_is_cult && ubuttons_list[_nid].align!='') _wrap_cls += ' cult_align_'+ubuttons_list[_nid].align;
		if(_enter) _wrap_cls += ' cult_enter';
		if(ubuttons_list[_nid].css!='') _wrap_cls += ' '+ubuttons_list[_nid].css;

		/* construir barra de botoes no estilo YOO */
		_html += '<div onselectstart="return false;" class="'+_wrap_cls+'" id="'+ubuttons_list[_nid].sid+'"';
		// estilo metal: opcoes lidas pelo motor de animacao
		if(ubuttons_list[_nid].style=='metal'){
			_html += ' data-metal-preset="'+ubuttons_list[_nid].metal_preset+'"';
			_html += ' data-metal-theme="'+ubuttons_list[_nid].metal_theme+'"';
			_html += ' data-metal-strength="'+ubuttons_list[_nid].metal_strength+'"';
			_html += ' data-metal-glow="'+(ubuttons_list[_nid].metal_glow?'1':'0')+'"';
		}
		 if(ubuttons_list[_nid].align!='') _html += 'style="text-align: '+ubuttons_list[_nid].align+';';
		 _html += '">';
		if(ubuttons_list[_nid].title!='') _html+= '<h2 class="ubuttons_title">'+ubuttons_list[_nid].title+'</h2>';

		if(_is_cult) _html += ubuttons_cult_row(_row, _enter);

		var _menu = ubuttons_list[_nid].menu;
		var _bc = 0;
		for(var _bid in _menu){
			var _opt = _menu[_bid];
			var _sid =  ubuttons_list[_nid].sid;
			var _style = '';
			var _btn_style = '';
			_opt = ubuttons_button_properties(_bid, _opt, _sid);

			if(_opt.margin_left) _btn_style += 'margin-left: '+_opt.margin_left+'px;';
			if(_opt.margin_right) _btn_style += 'margin-right: '+_opt.margin_right+'px;';
			if(_opt.align == 'right' || _opt.align == 'left') _btn_style += 'float: '+_opt.align;

			// estilo cult: mudar de linha ao completar a atual (a ultima medida vale para as demais)
			if(_is_cult && _opt.visible){
				if(_rows.length && _col >= _rows[Math.min(_row, _rows.length-1)]){
					_row++;
					_col = 0;
					_html += '</div>'+ubuttons_cult_row(_row, _enter);
				}
				if(_enter) _btn_style += ';animation-delay: '+(100 + _row*80 + _col*60)+'ms;';
				_col++;
			}

			// ordem na lista (primeiro, ultimo, etc...)
			var _class_number = '';
			if(!_bc) _class_number = 'ubutton_first';
			_bc++;
			if(_bc && _bc == ubuttons_list[_nid].count) _class_number = 'ubutton_last';

			// exportar objeto sanatizado
			ubuttons_list[_nid].menu[_bid] = _opt;

			var _img_html = '';

			// imagem explicita
			if(_opt.image!=''){
				_img_html = '<img class="ubuttons_image" height="64" width="64" src="'+_opt.image+'" alt="'+_opt.description+'">';	

			// imagem via CSS
			}else{
				var _icon = '';
				 if(_opt.icon!=''){
					var _use_mask = false;
					if(ubuttons_list[_nid].icon_mask === true){
						_use_mask = true;
					}else if(ubuttons_list[_nid].icon_mask !== false && _is_minui){
						var _ip = stdlib.icon_parse(_opt.icon, ubuttons_list[_nid].icon_prefix);
						if(_ip && _ip.fam == 'lu') _use_mask = true;
					}else if(ubuttons_list[_nid].icon_mask !== false && (_is_card || _is_cult)){
						_use_mask = ubuttons_icon_is_svg(_opt.icon, ubuttons_list[_nid].icon_prefix);
					}
					_icon = ' '+ stdlib.icon_class(_opt.icon, ubuttons_list[_nid].icon_prefix, _use_mask);
					_img_html = '<span class="ubutton_icon'+_icon+'"></span>';
				 }else{
					 // exibir icone padrao do modelo yoo
					if(ubuttons_list[_nid].style=='yoo') _img_html = '<span class="ubutton_icon"></span>';
				}
			}
			if(_opt.style!='') _style = ' style="'+_opt.style+'"';
				
			/* construir botao */
			var _action = '';
			var _keypress = 'return ubuttons_keypress('+_nid+', '+"'"+ _bid +"'"+', this, event);';
			var _keyup = 'return ubuttons_keyup('+_nid+', '+"'"+ _bid +"'"+', this, event);';
			var _blur = 'return ubuttons_blur('+_nid+', '+"'"+ _bid +"'"+');';
			var _focus = 'return ubuttons_focus('+_nid+', '+"'"+ _bid +"'"+');';
			if(_opt.url!=''){
				_action = "window.open('"+_opt.url+"');";
				//_action = "window.open('"+_opt.url+"'); return false;";
			}else{
				_action = 'ubuttons_click('+_nid+', '+"'"+ _bid +"'"+'); return false;';
			}
			
			// status
			var _click = true;
			var _status;
			switch(ubuttons_list[_nid].status){
				case true: _status = 'enabled'; break;
				case false: _status = 'disabled'; _click = false; break;
				default:
				case -1:
					_status = _opt.status;
					switch(_status){
						case 'enabled': case 'default': case 'cancel': break;
						case 'disabled': case false: case 0: _status = 'disabled'; _click = false; break;
						default: _status = 'enabled';
					}
					break;
			}
			if(!_click) _action = '';

			// estilo metal: botao sem label vira circulo
			var _is_metal = (ubuttons_list[_nid].style=='metal');
			if(_is_metal && _opt.label=='') _class_number += ' ubutton_metal_circle';

			// variante visual (por botao ou da barra)
			var _variant = (_opt.variant!='' ? _opt.variant : ubuttons_list[_nid].variant);
			if(_variant!='') _class_number += ' ubutton_var_'+_variant;
			if((_is_minui || _is_cult) && _opt.label=='') _class_number += ' ubutton_icononly';
			if(!_opt.visible) _btn_style = 'display:none;' + _btn_style;
			
			// unit - start
			_html += '<'+_tag+' class="ubutton_unit '+_class_number+' ubutton_'+_status+'" id="'+_opt.domid+'" onclick="'+_action+'" onkeypress="'+_keypress+'" onkeyup="'+_keyup+'" onblur="'+_blur+'" onfocus="'+_focus+'" title="'+_opt.description+'" style="'+_btn_style+'">';
			if(_is_metal) _html += ubuttons_metal_layers();
			_html += '<span class="ubutton_extra">';
				_html += '<span class="ubutton_button_inside"'+_style+'>';

				/* icone/imagem */
				_html+= _img_html;

				/* label */
				if(_is_card){
					_html += ubuttons_card_content(_opt, ubuttons_list[_nid].icon_prefix);
				}else{
					_html += '<span class="ubutton_label"'+_style+'>'+_opt.label+'</span>';
				}

			// fechar botao
				_html += '</span>';
			_html += '</span>';
			
			//_html += '</div>';
			_html += '</'+_tag+'>';
		}
		if(_is_cult) _html += '</div>'; // ultima linha
		_html += '</div>'; // principal
		//alert(_html);
		stdlib.set_html(ubuttons_list[_nid].domid, _html);

		// estilo metal: registrar botoes no motor de animacao
		if(ubuttons_list[_nid].style=='metal') ubuttons_metal_scan();

	}


	// gerar botao estatico HTML puro
	// _extra (estilo card): {subtitle: '', footer: '', footer_icon: ''}
	ubuttons_static = function(_style, _label, _icon, _action, _extra){
		var _html = '';
		// critica
		// A familia vem da mesma tabela de ubuttons() (ubuttons_icon_prefix), exceto 'nuva':
		// aqui 'nuva' sempre caiu no primeiro grupo de cases e usou 'sm-' (nunca 'micon-'),
		// comportamento mantido para nao trocar os icones de quem ja usa.
		switch(_style){
			case 'win7':
			case 'nuva':
			case 'jadm':
			case 'xmim':
			case 'simple':
			case 'metal':
			case 'minui':
			case 'minui-light':
			case 'minui-dark':
			case 'card':
			case 'card-light':
			case 'card-dark':
			case 'cult':
			case 'cult-light':
			case 'cult-dark':
			case 'yoo':
				break;
			default:
				_style = 'win7';
		}
		var _icon_prefix = (_style=='nuva' ? 'sm' : ubuttons_style_icon_prefix(_style));
		var _is_minui = ubuttons_is_minui(_style);
		// imagem no icone
		var _img_html = '';
		 if(_icon!=''){
			var _ip = (_is_minui ? stdlib.icon_parse(_icon, _icon_prefix) : false);
			var _use_mask = (_ip && _ip.fam == 'lu');
			if(ubuttons_is_card(_style) || ubuttons_is_cult(_style)) _use_mask = ubuttons_icon_is_svg(_icon, _icon_prefix);
			_img_html = '<span class="ubutton_icon '+ stdlib.icon_class(_icon, _icon_prefix, _use_mask) + '"></span>';
		 }else{
			 // exibir icone padrao do modelo yoo
			if(_style=='yoo'){
				_img_html = '<span class="ubutton_icon"></span>';
			}
		}

		// traducao
		_label = jlang_detect(_label);
		var _content = '<span class="ubutton_label">'+_label+'</span>';
		if(ubuttons_is_card(_style)){
			var _card = {label: _label, subtitle: '', footer: '', footer_icon: ''};
			if('object'==typeof(_extra)) for(var _ek in _extra) _card[_ek] = _extra[_ek];
			_card.subtitle = jlang_detect(_card.subtitle);
			_card.footer = jlang_detect(_card.footer);
			_content = ubuttons_card_content(_card, _icon_prefix);
		}

_html += '<div onselectstart="return false;" class="ubuttons '+ubuttons_style_class(_style)+'">';
	_html += '<button class="ubutton_unit ubutton_default'+(_style=='nuva'?' ubutton_first ubutton_last':'')+(_style=='metal'&&_label==''?' ubutton_metal_circle':'')+(ubuttons_is_cult(_style)&&_label==''?' ubutton_icononly':'')+'" onclick="'+(_action==''?'':_action+';')+'return false;">';
		if(_style=='metal') _html += ubuttons_metal_layers();
		_html += '<span class="ubutton_extra">';
			_html += '<span class="ubutton_button_inside">';
				_html += _img_html;
				_html += _content;
			_html += '</span>';
		_html += '</span>';
	_html += '</button>';
_html += '</div>';
		// estilo metal: animar assim que o HTML for inserido no DOM
		if(_style=='metal') setTimeout(ubuttons_metal_scan, 0);
		return _html;
	}
	// apelido
	ubutton_static = ubuttons_static;


