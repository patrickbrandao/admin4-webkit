{
	onload: false,
	onunload: false,
	ttl: 5,
	onload: function(_pname, _tname, _priv_data){
		stdlib.logit("TEST 005 - TEMPLATE ONLOAD, _pname="+_pname+" _tname="+_tname);
	},
	onregister: function(_pname, _template){
		stdlib.logit("TEST 005 - TEMPLATE ONREGISTER, _pname="+_pname);
	},
	onunregister: function(_pname, _template){
		stdlib.logit("TEST 005 - TEMPLATE ONUNREGISTER, _pname="+_pname);
	}
}