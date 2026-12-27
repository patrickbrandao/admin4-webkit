/* criar HTML do progress-bar */


	// recebe objeto, para ser compativel como modo estatico
	function jprogress_html(_obj){
		var html = '';
		var _use_hl = 1;

		if(_obj.style=='red' || _obj.style=='green' || _obj.style=='blue') _use_hl = 0;

		var _w = stdlib.parse_style_size(_obj.width);
		var _p = (_obj.perc);

		html+='<div class="jprogress_bg_middle">';
		html+=	'<div class="jprogress_bg_right">';
		html+=		'<div class="jprogress_bg_left" id="'+_obj._bgl_id+'">';
		
		if(_obj.started){
			html+=				'<div class="jprogress_fill" id="'+_obj._fill_id+'" style="width: '+_p+'%;">';
			html+=					'<div class="jprogress_fill_right">';
			html+=						'<div class="jprogress_fill_left">';
			if(_use_hl)
			html+=							'<div class="jprogress_highlight" id="'+_obj._highlight_id+'" style="margin-left: 6px;"></div>';
			html+=						'</div>';
			html+=					'</div>';
			html+=				'</div>';
		}else{
			html+='<div class="jprogress_highlight_ind" style="margin-left: -120px;"  id="'+_obj._highlight_id+'"></div>';
		}
		
		
		html+=			'</div>';
		html+=		'</div>';
		html+=	'</div>';

		// preencher progress bar
		return html;
	}


