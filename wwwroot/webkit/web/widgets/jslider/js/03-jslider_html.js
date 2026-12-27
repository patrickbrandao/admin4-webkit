

function jslider_html(_nid){
	var html = '';
	var _sid = jslider_list[_nid].sid;

	if(true){
		/* exportar tamanho do selector */
		jslider_list[_nid].selector_width = 16;
		jslider_list[_nid].min_x = -4;
		jslider_list[_nid].max_x = jslider_list[_nid].width - 18;
		var _icon = 'jslider_selector_default';
		if(jslider_list[_nid].icon!='') _icon = " jslider_icon "+stdlib.icon_class(jslider_list[_nid].icon, jslider_list[_nid].icon_prefix);
		
		
		if(
			jslider_list[_nid].style=='redset'||jslider_list[_nid].style=='redsetr'||
			jslider_list[_nid].style=='grayset'||jslider_list[_nid].style=='graysetr'
		){
			jslider_list[_nid].selector_width = 12;
		}
		if(jslider_list[_nid].style=='simple'){
			jslider_list[_nid].selector_width = 18;
		}
		
//		html += '<div class="jslider jslider_iblue" id="jslider_'+_sid+'" style="width: '+(jslider_list[_nid].width)+'px; height: 20px;">';
		html += 	'<div class="'+jslider_list[_nid].style+' jslider_container" id ="'+jslider_list[_nid].container+'" style="width: '+jslider_list[_nid].width+'px;" onclick="jslider_rule_click('+_nid+', this, event);">';
		html += 		'<div class="jslider_leftpart" id="'+jslider_list[_nid].leftpart+'"></div>';
		html += 		'<div class="jslider_leftside" id="'+jslider_list[_nid].leftside+'"></div>';
		html += 		'<div class="jslider_rightside" id="'+jslider_list[_nid].rightside+'"></div>';
		html += 		'<div class="jslider_rightpart" id="'+jslider_list[_nid].rightpart+'"></div>';
		
		// slider
		html += 		'<div class="jslider_selector '+_icon+' '+_nid+'" id="'+jslider_list[_nid].selector+'"></div>';
		
		// label
		if(jslider_list[_nid].show_value)
		html += 		'<span class="jslider_label" id="'+jslider_list[_nid].label+'"></span>';
		
		html += 	'</div>';

	}

	return(html);
	
}

/*
listenerBody: "function (event) {↵            __method.call(object, event || window.event);↵        }"

*/