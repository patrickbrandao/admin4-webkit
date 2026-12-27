/*

	Biblioteca de manipulacao de enderecos IPv4

*/

ipv4={};

// informacoes de um IPv4
ipv4.info = function(){
	var r = {
		valid: 0,
		ipv6_full: '',
		ipv4_min: '',
		ipv4_dec: '',
		ipv4_rev: '',
		ipv4_hex: '',
		ipv4_bin: '',
		bytes: {0:0,1:0,2:0,3:0}
	};
	return r;
}

ipv4.read = function(v4){
	
	var info = ipv4.info();
	
	return info;
}
