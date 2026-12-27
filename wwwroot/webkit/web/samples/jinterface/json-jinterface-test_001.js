{
	onload: false,
	onunload: false,
	ttl: 5,
	onload: function(_ps, _interface, _priv_data){
		stdlib.logit("O rato roeu a roupa do rei de roma");
		stdlib.logit("ps="+_ps);
		stdlib.logit("_interface="+_interface);
		stdlib.logit("_priv_data="+stdlib.debugobj(_priv_data));
	},
	onregister: function(_iname, _template){
		stdlib.logit("template::onregister() _iname="+_iname);
	},
	onunregister: function(_iname, _template){
		stdlib.logit("template::onunregister() _iname="+_iname);
	}
}
