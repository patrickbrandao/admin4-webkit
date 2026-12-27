
	// Acionar evento
	function jline_event(_nid, _event_name){
		if(typeof(jline_list[_nid])!='object') return false;
		if('function'==typeof(jline_list[_nid][_event_name])){
			var _fnc = jline_list[_nid][_event_name];
			jline_list[_nid][_event_name] = false;
			_fnc(_nid);
			jline_list[_nid][_event_name] = _fnc;
		}
	}

