/* funcoes para integrar com palco principal do navegador */

	// converter pripriedades de tamanho em porcentagem para pixels relativo ao tamanho da tela
	function wide_sizeize(_props){
		var _rewrite = {};
		if('object'!=typeof(_props)) return;
	
		// stdlib.set_html('trace', stdlib.time() + ": " + stdlib.debugobj(_props));

		// coletar valores absolutos
		var _screen = wide_getscenario();

		// analisar propriedades
		var _ix;
		for(_ix in _props){
			var _vx = _props[_ix];

			// tamanho base, altura menos distancias verticais
			var _size = _screen.height - (wide_global.offset_top + wide_global.offset_bottom);

			// processar porcentagem das propriedades afetadas
			switch(_ix){
				case 'width':
				case 'min_width':
				case 'max_width':
					// mudar para largura menos distancias laterais
					_size = _screen.width - (wide_global.offset_left + wide_global.offset_right);

				case 'height':
				case 'min_height':
				case 'max_height':
				case 'x':
				case 'y':
					// verificar se tem porcentagem
					if(stdlib.instr(_vx, '%')){
						_vx = stdlib.toint(stdlib.str_replace('%', '', _vx));
						_vx = stdlib.perc(_size, _vx);
						_rewrite._sizeperc = true;
					}
					break;
			}
			// copiar valor
			_rewrite[_ix] = (_vx);			
		}
		return(_rewrite);
	}

	// atualiza dimensoes da tela do navegador nas variaveis globais de wide
	function wide_getscenario(){
		/* obter dimensao do espaço total */
		var _idx;
		var _screen = getscenario();
		wide_global.scenario = (_screen);
		//for(_idx in _screen) wide_global[_idx] = _screen[_idx];

		/* calcular centro da janela */
		wide_global._left = stdlib.toint(_screen.width/2);
		wide_global._top = stdlib.toint(_screen.height/2);

		return(_screen);
	}


	/* captura do evento mousedown do navegador */
	function wide_mousedown(e) {
		e = e ? e : window.event;
		
		/* procurar por elemento com nid='nnn' e classe 'dragable'*/
		var _target = document.all ? e.srcElement : e.target;
		if(!_target) return;

		var _dragable = (/dragable/.test(_target.className));
		var _resizable = (/resizable/.test(_target.className));
		var _is_wide = (/wide/.test(_target.className));
		var _nid = 0;
		var _x;

		// nao e' componente wide, ignorar
		if(!_is_wide) return;

		// nao e' movivel ou redimencionavel, ignorar
		if(!_dragable && !_resizable) return;

		/* desativar selecao de texto no documento */
		stdlib_document.selectable(false);

		/* obter nid dos nomes de classe */
		var _classes = stdlib.explode(' ',_target.className);
		for(_x in _classes) if(stdlib.is_numeric(_classes[_x])) _nid = stdlib.toint(_classes[_x]);

		/* abortar se nid nao for identificada */
		if(!(_nid || 'object' == typeof(wide_list[_nid]))) return;

		/* abortar quando dragable ou resizable desativado para dada açao */
		if( (_dragable && !wide_list[_nid].drag) || (_resizable && !wide_list[_nid].resizable) ) return;

		// atualizar medidas do navegador
		wide_getscenario();

		/* modo drag-and-drop */
		if(_dragable){

			// ativar camada de bloqueio
			if(_nid) stdlib.style(wide_list[_nid].blocklayerid, {display:'block'});

			wide_global.drag_element = stdlib.getdom(wide_list[_nid].sid);
			if(!wide_global.drag_element) return;

			/* iniciar drag nessa janela */
			wide_global.drag_x = e.clientX - wide_global.drag_element.offsetLeft;
			wide_global.drag_y = e.clientY - wide_global.drag_element.offsetTop;
			wide_global.__dragging = true;
			wide_global.__resizing = false;
			wide_global.drag_nid = _nid;

			return;
		}

		/* modo resizable - ? cade ? */
		if(_resizable){
			wide_global.resize_element = stdlib.getdom(wide_list[_nid].sid);
			if(!wide_global.resize_element) return;

			// ativar camada de bloqueio
			if(_nid) stdlib.style(wide_list[_nid].blocklayerid, {display:'block'});

			/* iniciar drag nessa janela */
			wide_global.drag_x = e.clientX - wide_global.resize_element.offsetLeft;
			wide_global.drag_y = e.clientY - wide_global.resize_element.offsetTop;
			wide_global.__dragging = false;
			wide_global.__resizing = true;
			wide_global.resize_nid = _nid;

			// stdlib.logit('wide_mousedown.resizable NID='+_nid+' x='+wide_global.drag_x+' y='+wide_global.drag_y);

		}

	}

	/* captura do evento mousemove do navegador */
	function wide_mousemove(e){

		var _x = 0;
		var _y = 0;
		if(!wide_global.__dragging && !wide_global.__resizing) return;

		/* carregar propriedades da janela */
		var _nid = (wide_global.__dragging? wide_global.drag_nid:wide_global.resize_nid);
		if(!_nid || 'object' != typeof(wide_list[_nid])) return;
		/* movimentacao do modo drag-and-drop */
		e = e ? e : window.event;
		_x = (e.clientX - wide_global.drag_x);
		_y = (e.clientY - wide_global.drag_y);
		if(wide_global.__dragging){
			/* mover e armazenar posicao na janela em wide_list */
			/*
			if(_x >= 0 && (!wide_global.scenario.width || _x < wide_global.scenario.width)){
				wide_global.drag_element.style.left = _x + 'px';
				wide_list[_nid]._left = stdlib.toint(_x);
				wide_list[_nid].x = (_x);
				if('boolean'==typeof(wide_list[_nid].pm_x)) wide_list[_nid].pm_x = (_x);
			}
			if(_y >= 0 && (!wide_global.scenario.height||_y < wide_global.scenario.height)){
				wide_global.drag_element.style.top = _y + 'px';
				wide_list[_nid]._top = stdlib.toint(_y);
				wide_list[_nid].y = (_y);
				if('boolean'==typeof(wide_list[_nid].pm_y)) wide_list[_nid].pm_y = (_y);
			}
			*/
			if( !wide_global.scenario.width || _x < wide_global.scenario.width ){
				// limite minimo em zero
				if(_x < 1) _x = 0;

				wide_global.drag_element.style.left = _x + 'px';
				wide_list[_nid]._left = stdlib.toint(_x);
				wide_list[_nid].x = (_x);
				if('boolean'==typeof(wide_list[_nid].pm_x)) wide_list[_nid].pm_x = (_x);
			}

			if( !wide_global.scenario.height||_y < wide_global.scenario.height ){
				// limite minimo em zero
				if(_y < 1) _y = 0;

				wide_global.drag_element.style.top = _y + 'px';
				wide_list[_nid]._top = stdlib.toint(_y);
				wide_list[_nid].y = (_y);
				if('boolean'==typeof(wide_list[_nid].pm_y)) wide_list[_nid].pm_y = (_y);
			}
			// disparar evento onmove continuo
			// disparar onmove (evento continuo)
			if('function'==typeof(wide_list[_nid].onmove)){
				wide_list[_nid].onmove(_nid, wide_list[_nid].x, wide_list[_nid].y);
			}
		}

		/* movimentacao do modo resize */
		if(wide_global.__resizing){

			// Ativar camada de bloqueio
			if(_nid) stdlib.style(wide_list[_nid].blocklayerid, {display:'black'});

			/* tamanho da janela */
			var _width = wide_list[_nid].width + wide_list[_nid].offset_width;
			var _height = wide_list[_nid].height + wide_list[_nid].offset_height;
			if(!wide_global.resize_width) wide_global.resize_width = _width;
			if(!wide_global.resize_height) wide_global.resize_height = _height;

			/* coletar posicoes do mouse e do topo superior esquerdo da janela */
			var _xw = wide_list[_nid]._left;
			var _yw = wide_list[_nid]._top;
			var _xdif = _x - _xw;
			var _ydif = _y - _yw;

			/* calcular largura somando/subtraindo diferençao */
			var new_width = (_width + _xdif);
			var new_height = (_height + _ydif);
			var new_width_content = (_width + _xdif)-wide_list[_nid].offset_width;
			var new_height_content = (_height + _ydif)-wide_list[_nid].offset_height;

			var min_width = wide_list[_nid].min_width;
			var min_height = wide_list[_nid].min_height;
			var max_width = wide_list[_nid].max_width;
			var max_height = wide_list[_nid].max_height;

			// impedir violacao de tamanho minimo
			if(new_width_content < min_width){
				new_width_content = min_width;
				new_width= new_width_content + wide_list[_nid].offset_width;
			}
			if(new_height_content < min_height){
				new_height_content = min_height;
				new_height = new_height_content + wide_list[_nid].offset_height;
			}

			// impedir violacao de tamanho maximo
			if(wide_list[_nid].max_width && new_width_content > max_width){
				new_width = wide_global.resize_width + wide_list[_nid].offset_width;
				new_width_content = wide_global.resize_width;
			}
			if(wide_list[_nid].max_height && new_height_content > max_height){
				new_height = wide_global.resize_height + wide_list[_nid].offset_height;
				new_height_content = wide_global.resize_height;
			}

			// // impedir violacao de tamanho minimo
			// if(new_width < min_width){
			// 	new_width=wide_global.resize_width + wide_list[_nid].offset_width;
			// 	new_width_content=wide_global.resize_width;
			// }
			// if(new_height < min_height){
			// 	new_height=wide_global.resize_height + wide_list[_nid].offset_height;
			// 	new_height_content=wide_global.resize_height;
			// }

			// // impedir violacao de tamanho maximo
			// if(wide_list[_nid].max_width && new_width_content > max_width){
			// 	new_width=wide_global.resize_width + wide_list[_nid].offset_width;
			// 	new_width_content=wide_global.resize_width;
			// }
			// if(wide_list[_nid].max_height && new_height_content > max_height){
			// 	new_height=wide_global.resize_height + wide_list[_nid].offset_height;
			// 	new_height_content=wide_global.resize_height;
			// }
			
			// setar novo tamanho no dom (mestre)
			stdlib.setdomsize(wide_list[_nid].sid, new_width, new_height);

			// setar novo tamanho no dom (conteudo)
			stdlib.setdomsize('wide_' + wide_list[_nid].sid, new_width_content, new_height_content);

			/* tabela interna (moldura) recebe valor mestre - todo estilo gera a tabela,
			   nao depender de lista de estilos (estilos novos ficavam com a moldura antiga) */
			if(document.getElementById('wide_table_' + wide_list[_nid].sid))
				stdlib.setdomsize('wide_table_' + wide_list[_nid].sid, new_width, new_height);

			// disparar onresize (evento continuo)
			if('function'==typeof(wide_list[_nid].onresize)) wide_list[_nid].onresize(_nid, new_width_content, new_height_content);

			/* salvar para exportar no mouse-up */
			wide_global.resize_width = new_width_content;
			wide_global.resize_height = new_height_content;

			// stdlib.logit('wide_mousemove > resizable w='+new_width+' h='+new_height+' c_w='+new_width_content+' c_h='+new_height_content);
			stdlib.set_html('detail', 'wide_mousemove nid='+_nid+'<br>'+
				'new_width='+new_width+' new_height='+new_height+'<br>'+
				'new_width_content='+new_width_content+' new_height_content='+new_height_content+'<br>'+
				'min_width='+min_width+' min_height='+min_height+'<br>'+
				'max_width='+max_width+' max_height='+max_height+'<br>'
			);

		}

	}

	/* captura do evento mouseup do navegador */
	function wide_mouseup(e){
		var _nid = 0;
		/* desativar selecao de texto no documento */
		stdlib_document.selectable(true);

		// stdlib.logit('wide_mouseup called'+_nid+' - wide_global.__resizing='+wide_global.__resizing+' wide_global.__dragging='+wide_global.__dragging+' wide_global.resize_nid='+wide_global.resize_nid+' wide_global.drag_nid='+wide_global.drag_nid);

		// evento de resize
		if(wide_global.__resizing && wide_global.resize_nid){
			_nid = wide_global.resize_nid;

			/* exportar para objeto da janela (apenas quando terminar o drag!) */
			wide_list[_nid].width=wide_global.resize_width;
			wide_list[_nid].height=wide_global.resize_height;

			// disparar evento onresized (ato finado)
			if('function'==typeof(wide_list[_nid].onresized)) wide_list[_nid].onresized(_nid, wide_global.resize_width, wide_global.resize_height);

		// evento de move
		}else if(wide_global.__dragging && wide_global.drag_nid){
			_nid = wide_global.drag_nid;

			/* exportar para objeto da janela (apenas quando terminar o drag!) */
			//wide_list[_nid].x=wide_global.resize_width;
			//wide_list[_nid].y=wide_global.resize_height;
			
			// disparar onresize
			//-if(wide_list[_nid].pm_x!=wide_list[_nid].x && wide_list[_nid].pm_y != wide_list[_nid].y)
			//-	cm_event(_nid, 'wide', 'onmove');
			//wide_event(_nid, 'onmove');

			if(wide_list[_nid].pm_x != wide_list[_nid].x || wide_list[_nid].pm_y != wide_list[_nid].y)
				// disparar evento onmoved (ato finado)
				if('function'==typeof(wide_list[_nid].onmoved)) 
					wide_list[_nid].onmoved(_nid, wide_list[_nid].x, wide_list[_nid].y);
				//-
			//-
			
			// resetar posicoes iniciais de deteccao de alteracao
			wide_list[_nid].pm_x = false;
			wide_list[_nid].pm_y = false;

		}

		// Desativar camada de bloqueio
		if(_nid) stdlib.style(wide_list[_nid].blocklayerid, {display:'none'});

		// stdlib.logit('wide_mouseup nid='+_nid+' - wide_global.__dragging='+wide_global.__dragging+' wide_global.resize_nid='+wide_global.resize_nid+' wide_global.drag_nid='+wide_global.drag_nid+' :: end');

		/* destruir todos os ponteiros de movimentacao e resize de janelas wide */
		wide_global.__dragging=false;
		wide_global.drag_nid=0;
		wide_global.drag_id=0;

		wide_global.__resizing=false;
		wide_global.resize_nid=0;
		wide_global.resize_id=0;

	}

	// definir tamanho da janela
	/*
	function wide_set_size(_xid, _w, _h){

		stdlib.logit('wide_set_size '+_xid+' to w='+_w+' h='+_h);

		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(!_nid) return(-1);
		if(typeof(wide_list[_nid])!='object') return(-2);

		wide_list[_nid].width = _w;
		wide_list[_nid].height = _h;
		
		wide_sync_size(_nid);

		// disparar onresize
		//cm_event(_nid, 'wide', 'onresize');

		return true;
	}
	*/

	// sincronizar tamanho da janela com os numeros armazenados no objeto
	function wide_sync_size(_xid){

		//stdlib.logit('wide_sync_size '+_xid);

		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(!_nid) return(-1);
		if(typeof(wide_list[_nid])!='object') return(-2);
		var _sid = wide_list[_nid].sid;

		// tamanho da janela
		var _width = wide_list[_nid].width + wide_list[_nid].offset_width;
		var _height = wide_list[_nid].height + wide_list[_nid].offset_height;

		// calcular largura somando/subtraindo diferençao
		var new_width = (_width);
		var new_height = (_height);
		var new_width_content = _width - wide_list[_nid].offset_width;
		var new_height_content = _height - wide_list[_nid].offset_height;

		// impedir violacao de tamanho minimo
		if(new_width<wide_list[_nid].min_width){
			new_width=wide_global.resize_width + wide_list[_nid].offset_width;
			new_width_content=wide_global.resize_width;
		}
		if(new_height<wide_list[_nid].min_height){
			new_height=wide_global.resize_height + wide_list[_nid].offset_height;
			new_height_content=wide_global.resize_height;
		}

		// impedir violacao de tamanho maximo
		if(wide_list[_nid].max_width && new_width_content>wide_list[_nid].max_width){
			new_width=wide_global.resize_width + wide_list[_nid].offset_width;
			new_width_content=wide_global.resize_width;
		}
		if(wide_list[_nid].max_height && new_height_content>wide_list[_nid].max_height){
			new_height=wide_global.resize_height + wide_list[_nid].offset_height;
			new_height_content=wide_global.resize_height;
		}

		// setar novo tamanho no dom (mestre)
		stdlib.setdomsize(wide_list[_nid].sid,new_width,new_height);

		// setar novo tamanho no dom (conteudo)
		stdlib.setdomsize('wide_' + wide_list[_nid].sid,new_width_content,new_height_content);
		
		// tabela interna (moldura) recebe valor mestre - todo estilo gera a tabela
		if(document.getElementById('wide_table_' + wide_list[_nid].sid))
			stdlib.setdomsize('wide_table_' + wide_list[_nid].sid,new_width,new_height);
			
	}



