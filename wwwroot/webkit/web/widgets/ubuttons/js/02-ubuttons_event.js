


	// click do botao
	function ubuttons_click(_nid, _btn_id){
		if(ubuttons_checkup(_nid)<0) return(-1);
		if('object'!=typeof(ubuttons_list[_nid])) return(-5);
		if('object'!=typeof(ubuttons_list[_nid].menu)) return(-2);
		if('object'!=typeof(ubuttons_list[_nid].menu[_btn_id])) return(-3);
		if(ubuttons_list[_nid].menu[_btn_id].status == 'disabled') return(-4);

		var _exec_global = true;
		var _btn_obj = ubuttons_list[_nid].menu[_btn_id];
		var _r = 0;

		// funcao global, copiar
		var _btn_fnc = _btn_obj.onclick;
		var _glb_fnc = ubuttons_list[_nid].onclick;

		// funcao de click do botao
		if('function'==typeof(_btn_fnc)){
			var _x = _btn_fnc(_nid, _btn_id, _btn_obj);
			if('boolean'==typeof(_x)) _exec_global = _x;
			_r = 1;
		}

		// funcao de clique global
		if(_exec_global && 'function'==typeof(_glb_fnc)){
			_glb_fnc(_nid, _btn_id, _btn_obj);
			return(2);
		}else if('function'==typeof(_glb_fnc)){
			return(-4);
		}
		return(1);
	}


	// tecla pressionada no botao
	function ubuttons_keypress(_nid, _bid, _this, _event){
		//stdlib.logit("KEYPRESS nid="+_nid+" bid="+_bid);
		if('object'!=typeof(ubuttons_list[_nid]) || 'object'!=typeof(ubuttons_list[_nid].menu[_bid])) return true;
		var _me = ubuttons_list[_nid].menu[_bid];

		var _code;
		var _chr;
		if(navigator.appName == "Netscape"){
			_code = parseInt(_event.which, 10);
		}else{
			_code = parseInt(_event.keyCode, 10);
		}
		if(_code==9){
			// TAB
			// mudar para classe mouse-over
			stdlib.addcss(_me.domid, 'ubutton_focus');
		}else if(_code==32){
			// SPACE
			stdlib.addcss(_me.domid, 'ubutton_active');
		}
		return true;
	}
	// tecla liberada
	function ubuttons_keyup(_nid, _bid, _this, _event){
		//stdlib.logit("KEYUP nid="+_nid+" bid="+_bid);
		if('object'!=typeof(ubuttons_list[_nid]) || 'object'!=typeof(ubuttons_list[_nid].menu[_bid])) return true;
		var _me = ubuttons_list[_nid].menu[_bid];
		var _code;
		var _chr;
		if(navigator.appName == "Netscape"){
			_code = parseInt(_event.which, 10);
		}else{
			_code = parseInt(_event.keyCode, 10);
		}
		// disparar evento no space
		if(_code==32){
			window.setTimeout(function(){ ubuttons_inside_blur(_nid, _bid); }, 40);
		}

		return true;
	}
	function ubuttons_inside_blur(__nid, __bid){
		ubuttons_blur((__nid), (__bid));
	}
	function ubuttons_blur(_nid, _bid){
		//stdlib.logit("BLUR nid="+_nid+" bid="+_bid);
		if('object'!=typeof(ubuttons_list[_nid]) || 'object'!=typeof(ubuttons_list[_nid].menu[_bid])) return true;
		var _me = ubuttons_list[_nid].menu[_bid];
		stdlib.delcss(_me.domid, 'ubutton_focus');
		stdlib.delcss(_me.domid, 'ubutton_active');
	}
	function ubuttons_focus(_nid, _bid){
		//stdlib.logit("FOCUS nid="+_nid+" bid="+_bid);
		if('object'!=typeof(ubuttons_list[_nid]) || 'object'!=typeof(ubuttons_list[_nid].menu[_bid])) return true;
		var _me = ubuttons_list[_nid].menu[_bid];
		stdlib.addcss(_me.domid, 'ubutton_focus');
		return true;
	}
