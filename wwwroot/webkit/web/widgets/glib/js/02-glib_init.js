
/* construtor de graficos */


	function chart(_sid, _options){
	
		/* importar objeto: propriedades */
		var _gobj = glib_properties(_sid, _options);
		var _nid = _gobj.nid;
	
		// limpar caso atual esteja em uso
		glib_destroy(_nid);

		// exportar objeto
		glib_list[_nid]=_gobj; _gobj=false;

		// criar tag do menu em BODY
		if(!stdlib.getdom(glib_list[_nid].domid)) return -1;
		stdlib.css(glib_list[_nid].domid, 'glib_chart');

		// dimensoes principais do dom mestre
		var _master_style = stdlib.objcopy(glib_list[_nid]);
		_master_style.width += 1;
		_master_style.height += 1;
		stdlib.style(glib_list[_nid].domid, _master_style);

		// criar quadro interno
		stdlib.set_html(glib_list[_nid].domid, '<span id="'+glib_list[_nid].frame_id+'" class="glib_frame"></span>');
		stdlib.style(glib_list[_nid].frame_id, glib_list[_nid].frame);
		
		// preparar paleta de cores
		if(typeof(glib_list[_nid].chart.palettecolors)!='object') glib_list[_nid].chart.palettecolors = glib_palette(glib_list[_nid].chart.palette);

		// construir esquema do grafico
		glib_html_boot(_nid);

		// preencher o grafico com dados
		if(glib_list[_nid].loadmethod=='json'){
			// imprimir loading
			glib_loading(_nid);

			// invocar motor
			glib_remote_up(_nid);
		}else{
			glib_build(_nid);
		}
		return(_nid);
	}


	// Reiniciar lista vazia na ausencia de componentes
	function glib_cleanup(_nid){
		if(!stdlib.objcountobj(glib_list)) glib_list = {};
	}

	// Limpar registro do componente
	function glib_clean(_nid){
		if('undefined'!=typeof(glib_list[_nid])) glib_list[_nid] = false;
	}

	// Obter objeto do componente
	function glib_component_get(_nid){
		if('object'==typeof(glib_list[_nid])) return glib_list[_nid];
		return false;
	}



	// preencher frame com animacao de loading
	function glib_loading(_nid){
		var _html = '';
		var _w = glib_list[_nid].width;
		var _h = glib_list[_nid].height;
		_html += '<div style="';
		_html += 'width: '+_w+'px; height: '+_h+'px; display: inline-block; background-color: #fff;';
		_html += '">';
		_html += '<div class="sm-label-with-icon sm-load-content" style="';
		_html += 'margin-top: '+((_h/2)-20)+'px;';
		_html += 'margin-left: ' + ((_w/2)-40) +'px';
		_html += '">';
		_html += jlang('loading');
		_html += '</div>';
		_html += '</div>';

		stdlib.set_html(glib_list[_nid].frame_id, _html);
	}

	// construir html final e imprimir no DOM
	function glib_build(_nid){

		// processar dados em SDATA
		glib_prepare_data(_nid);

		// desenhar partes:
		// titulo
		glib_draw_title(_nid);			
		
		// legenda inferior
		glib_draw_legend(_nid);

		// area de trabalho - quadro de trabalho
		glib_draw_work(_nid);

		// textos associados as escalas			
		glib_draw_text(_nid);
			
		// desenhar series
		glib_draw_series(_nid);


		var _html = '';
		for(var _k in glib_list[_nid].html){
			_html += glib_list[_nid].html[_k];
		}
		stdlib.set_html(glib_list[_nid].frame_id, _html+'</svg>');
	}

	// destruir menu
	function glib_destroy(_xid){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.str2number(_xid);
		if('undefined'==typeof(glib_list[_nid])) return false;

		// parar motor
		cm_engine_stop(_nid, 'glib');

		// destruir
		stdlib.domdelete(glib_list[_nid].base_id);

		// zerar
		glib_list[_nid] = false;

		return true;
	}




















