

	// construir aquarela
	function jsmenu_build_color(_nid){
		var html = '';
		// saltos de valores
		var _salt = {1:'0', 2:'3', 3:'6', 4:'9', 5:'C', 6:'F'};
	
		html += '<div class="jsmenu_color_container">';
		
		// valor selecionado atual (amostra)
		html += '<div class="jsmenu_color_value" id="'+jsmenu_list[_nid].value_id+'"></div>';
		html += '<div class="jsmenu_color_label" id="'+jsmenu_list[_nid].label_id+'"></div>';

		// box com todos os valores
		html += '<div class="jsmenu_color_box">';

		var _i; var _j; var _k; var _h; var _v;
		var _x=0; var _y=0; var _m;
	
		// pool de cores
		var _red = '0';
		var _green = '0';
		var _blue = '0';	
		var _vr = 0; var _vg = 0; var _vb = 0;

		// cores primarias na primeira coluna
		for(_j=1;_j<=3;_j++){
			for(_i=1;_i<=12;_i++){

				if(_j==1){
					// coluna primaria, apenas preto
					_x = 0;
				}else if(_j==3){
					// coluna tercearia, apenas preto
					_x = 20;
					_red = '0'; _green = '0'; _blue = '0';
				}else{
					_x = 10;
					// variacao de cores
					if(_i<=6){
						// tons de preto a branco
						_red = _salt[_i]; _green = _salt[_i]; _blue = _salt[_i];
					}else{
						// super-cores
						_red = '0'; _green = '0'; _blue = '0';
						switch(_i){
							case  7: _red   = 'F'; break;
							case  8: _green = 'F'; break;
							case  9: _blue  = 'F'; break;
							case 10: _red  = 'F'; _green = 'F'; break;
							case 11: _blue  = 'F'; _green = 'F'; break;
							case 12: _blue  = 'F'; _red = 'F'; break;
						}
					}
					
				}
				_y=(_i?10*(_i-1):-1);

				var _color = _red+_green+_blue;
				html += '<div class="jsmenu_opt"';
				html += ' onmouseover="jsmenu_color_preview('+_nid+', '+"'"+_red+"'"+', '+"'"+_green+"'"+', '+"'"+_blue+"'"+');"';
				html += ' onclick="jsmenu_color_click('+_nid+', '+"'"+_red+"'"+', '+"'"+_green+"'"+', '+"'"+_blue+"'"+');"';
				html += ' style="top: '+_y+'px; left: '+_x+'px; background-color: #'+_color+'"></div>';

			}
			
		}

		// variar colunas
		for(_j=1; _j<=18; _j++){
			_x=19+(_j?10*_j:0);
			_y=-1;
	
			// variante de GREEN global - verde varia 3 vezes da esquerda para direita
			_green = _salt[(_j <= 6 ? _j : _j <= 12 ? _j-6 : _j - 12)];
			
			// variar linhas
			for(_i=1;_i<=12;_i++){

				// variante de AZUL global - azul varia 2 vezes da cima para baixo
				_blue = _salt[(_i <= 6 ? _i : _i-6)];

				// variante de VERMELHO setorial - vermelho varia a cada setor
				var _qr = 1;
				if(_i<=6){
					// quadrantes 1 2 e 3
					if(_j<=6){
						_qr = 1;
					}else if(_j<=12){
						_qr = 2;
					}else{
						_qr = 3;
					}
				}else{
					// quadrantes 4 5 e 6
					if(_j<=6){
						_qr = 4;
					}else if(_j<=12){
						_qr = 5;
					}else{
						_qr = 6;
					}
				}
				_red = _salt[_qr];
				var _color = _red+_green+_blue;
				html += '<div class="jsmenu_opt"';
				html += ' onmouseover="jsmenu_color_preview('+_nid+', '+"'"+_red+"'"+', '+"'"+_green+"'"+', '+"'"+_blue+"'"+');"';
				html += ' onclick="jsmenu_color_click('+_nid+', '+"'"+_red+"'"+', '+"'"+_green+"'"+', '+"'"+_blue+"'"+');"';
				html += ' style="top: '+_y+'px; left: '+_x+'px; background-color: #'+_color+'"></div>';
				_y+=10;
			}
		}
		html += '</div>';
		html+='</div>'; // fim container

		stdlib.set_html(jsmenu_list[_nid].domid, html);

		// colocar auto-close ativo, sera desativado se o usuario interagir com o menu
		jsmenu_list[_nid].autoclose_status = 2;

	}

	// preview - visualizar cor candidata
	function jsmenu_color_preview(_nid, _red, _green, _blue){
		var _color = '#'+_red+_green+_blue;
		stdlib.style(jsmenu_list[_nid].value_id, {background: _color});
		stdlib.set_html(jsmenu_list[_nid].label_id, _color);
		// jsmenu_color_label
	}

	/* click sobre o item do menu */
	function jsmenu_color_click(_nid, _red, _green, _blue){
		var _color = '#'+_red+_green+_blue;
		var _close = true;
		// invocar evento general do menu
		if(jsmenu_checkup(_nid)){
			if('function'==typeof(jsmenu_list[_nid].onclick)){
				_close = jsmenu_list[_nid].onclick(_nid, _color, {color:_color, red: _red, green: _green, blue: _blue});
				if('boolean'!=typeof(_close)) _close = true;
			}
		}
		// salvar valor escolhido
		jsmenu_list[_nid].value = _color;

		// preencher valor
		stdlib.setvalue(jsmenu_list[_nid].setid, _color);

		// fechar menu
		if(_close) jsmenu_close(_nid);
	}



