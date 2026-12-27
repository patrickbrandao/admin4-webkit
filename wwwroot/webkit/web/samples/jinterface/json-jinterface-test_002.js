{
	onload: false,
	onunload: false,
	ttl: 5,
	onload: function(_ps, _interface, _priv_data){
		stdlib.logit("TEST 004 - ONLOAD, ps="+_ps+" interface="+_interface);
	},
	onregister: function(_pname, _template){
		stdlib.logit("TEST 004 - template::onregister() _pname="+_pname);
	},
	onunregister: function(_pname, _template){
		stdlib.logit("TEST 004 - template::onunregister() _pname="+_pname);
	}
}
