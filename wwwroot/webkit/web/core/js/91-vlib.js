

/* biblioteca de validacao de conteudo para formularios e palavras */
	
	vlib = {};

	// verificar se um e-mail é sintaticamente correto
	vlib.email = function(email){
		// formatos corretos
		var checklist = {};
		
		// comecando com a-z 0-9, com mais caracteres entre a-z, 0-9, _-. antes do @
		checklist[0] = '^[a-z0-9]+[a-z0-9._-]*[a-z0-9]+@';
		
		// validar nome de dominio com caracteres validos
		checklist[1] = '.*@[0-9a-z-]+\\.[a-z0-9-]+';
		
		// nao pode terminar com . ou @
		checklist[2] = '[a-z0-9]+$';
		
		// extensao final de e-mail valido
		checklist[3] = '^[0-9a-z_.-]+@.*\.(ad|ae|aero|af|ag|ai|al|am|an|ao|aq|ar|arpa|as|at|au|aw|az|ba|bb|bd|be|bf|bg|bh|bi|biz|bj|bm|bn|bo|br|bs|bt|bv|bw|by|bz|ca|cc|cd|cf|cg|ch|ci|ck|cl|cm|cn|co|com|coop|cr|cs|cu|cv|cx|cy|cz|de|dj|dk|dm|do|dz|ec|edu|ee|eg|eh|er|es|et|eu|fi|fj|fk|fm|fo|fr|ga|gb|gd|ge|gf|gh|gi|gl|gm|gn|gov|gp|gq|gr|gs|gt|gu|gw|gy|hk|hm|hn|hr|ht|hu|id|ie|il|in|info|int|io|iq|ir|is|it|jm|jo|jp|ke|kg|kh|ki|km|kn|kp|kr|kw|ky|kz|la|lb|lc|li|lk|lr|ls|lt|lu|lv|ly|ma|mc|md|mg|mh|mil|mk|ml|mm|mn|mo|mp|mq|mr|ms|mt|mu|museum|mv|mw|mx|my|mz|na|name|nc|ne|net|nf|ng|ni|nl|no|np|nr|nt|nu|nz|om|org|pa|pe|pf|pg|ph|pk|pl|pm|pn|pr|pro|ps|pt|pw|py|qa|re|ro|ru|rw|sa|sb|sc|sd|se|sg|sh|si|sj|sk|sl|sm|sn|so|sr|st|su|sv|sy|sz|tc|td|tf|tg|th|tj|tk|tm|tn|to|tp|tr|tt|tv|tw|tz|ua|ug|uk|um|us|uy|uz|va|vc|ve|vg|vi|vn|vu|wf|ws|ye|yt|yu|za|zm|zw)$';
		
		// antigo validador, da erro com e-mail: setor@cidade.uf.gov.br
		//checklist[2] = '^[0-9a-z]+([_.-]?[0-9a-z]+)*@([a-z0-9]+\\.)?[a-z0-9]+\\.(ad|ae|aero|af|ag|ai|al|am|an|ao|aq|ar|arpa|as|at|au|aw|az|ba|bb|bd|be|bf|bg|bh|bi|biz|bj|bm|bn|bo|br|bs|bt|bv|bw|by|bz|ca|cc|cd|cf|cg|ch|ci|ck|cl|cm|cn|co|com|coop|cr|cs|cu|cv|cx|cy|cz|de|dj|dk|dm|do|dz|ec|edu|ee|eg|eh|er|es|et|eu|fi|fj|fk|fm|fo|fr|ga|gb|gd|ge|gf|gh|gi|gl|gm|gn|gov|gp|gq|gr|gs|gt|gu|gw|gy|hk|hm|hn|hr|ht|hu|id|ie|il|in|info|int|io|iq|ir|is|it|jm|jo|jp|ke|kg|kh|ki|km|kn|kp|kr|kw|ky|kz|la|lb|lc|li|lk|lr|ls|lt|lu|lv|ly|ma|mc|md|mg|mh|mil|mk|ml|mm|mn|mo|mp|mq|mr|ms|mt|mu|museum|mv|mw|mx|my|mz|na|name|nc|ne|net|nf|ng|ni|nl|no|np|nr|nt|nu|nz|om|org|pa|pe|pf|pg|ph|pk|pl|pm|pn|pr|pro|ps|pt|pw|py|qa|re|ro|ru|rw|sa|sb|sc|sd|se|sg|sh|si|sj|sk|sl|sm|sn|so|sr|st|su|sv|sy|sz|tc|td|tf|tg|th|tj|tk|tm|tn|to|tp|tr|tt|tv|tw|tz|ua|ug|uk|um|us|uy|uz|va|vc|ve|vg|vi|vn|vu|wf|ws|ye|yt|yu|za|zm|zw)$';
		//bug resolvido: setor@cidade.uf.gov.br
		// formatos errados
		var errlist = {
			0: '^[0-9a-z_.-]+$',
			1: '@@',
			2: '@.*@',
			3: '\\.\\.',
			4: '\\.[0-9]+\\.',
			5: '^[_.-]',
			6: '[_.-]$',
			7: '^@',
			8: '[._@-]$'
		};
		var j;
		for(j in errlist) if(stdlib.eregi(errlist[j], email)) return(false);
		var i;
		for(i in checklist) if(!stdlib.eregi(checklist[i], email)) return(false);
		return(true);
	}
	vlib.email_char = function(char){
		var truelist = {
			0:'[a-z0-9@._-]'
		};
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}
	
	// verificar se um nome de usuario é sintaticamente correto
	vlib.username = function(username){
		var checklist = {
			0: '^[a-z0-9_.-]+$'
		};
		var errlist = {
			0: '^[.-]',
			1: '@',
			2: '[.-]$',
			3: '^[_.-]$'
		};
		var j;
		for(j in errlist) if(stdlib.eregi(errlist[j], username)) return(false);
		var i;
		for(i in checklist) if(!stdlib.eregi(checklist[i], username)) return(false);
		return(true);
	}
	vlib.username_char = function(char){
		var truelist = {
			0: '[a-z0-9._-]'
		};
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}


	// verificar se um nome de usuario do TWITTER
	vlib.twitter = function(twitter){
		if('string'!=typeof(twitter)) return(false);

		// nome de usuário sem inicio @ é valido
		if(vlib.username(twitter)) return(true);

		// se o inicio tiver @ e depois disso for um usuario, é valido
		var _1 = twitter.substr(0,1);
		if(_1=='@'&& vlib.username(twitter.substr(1))) return(true);

		// o resto é falso!
		return(false);
	}
	vlib.twitter_char = function(char){
		var truelist = {
			0: '[a-z0-9@._-]'
		};
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}

	
	// verificar se um login é valido, difere de username por suportar e-mails
	vlib.login = function(login){
		if(vlib.email(login)) return(true);
		if(vlib.username(login)) return(true);
		return(false);
	}
	vlib.login_char = function(char){
		var truelist = {
			0: '[a-z0-9@._-]'
		};
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}
	
	// verificar se é um endereço IP sintaticamente correto
	vlib.ipv4 = function(ipv4){
		var checklist = {};

		// ip de 4 partes
		var _p = stdlib.explode('.', ipv4);
		var _c = stdlib.objcount(_p);
		if(_c!=4) return(false);
		
		// cada parte precisa ser numerica entre 0 e 255
		for(var _i=0; _i<4; _i++){
			var _n = stdlib.toint(_p[_i]);
			if(_n<0||_n>255) return(false);
		}

		// usar expressao regular
		checklist[0] = '^((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){3}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})$';
		checklist[1] = '^([0-9]+\.[0-9]+\.[0-9]+\.[0-9]+)$';
		var errlist = {0:'[^0-9.]'};
		var j;
		for(j in errlist) if(stdlib.eregi(errlist[j], ipv4)) return(false);
		var i;
		for(i in checklist) if(!stdlib.eregi(checklist[i], ipv4)) return(false);
		return(true);
	}; vlib.ip = vlib.ipv4;


	// verificar se é um endereço IP de rede sintaticamente correto
	vlib.ipv4net = function(ipv4net){
		var checklist = {};
		//stdlib.debug("ipv4net teste "+ipv4net, true);
		// ip de 4 partes 1 2 3 4/0
		var _p = stdlib.explode('.', ipv4net);
		var _c = stdlib.objcount(_p);
		if(_c!=4) return(false);

		// cada parte precisa ser numerica entre 0 e 255
		for(var _i=0; _i<4; _i++){
			var _n = stdlib.toint(_p[_i]);
			if(_i<3){
				if(_n<0||_n>255) return(false);
			}else{
				// quarta parte
				// x/n
				var _m = stdlib.explode('/', _p[_i]);
				if(stdlib.objcount(_m)!=2) return(false);
				// verificar se a ultimar parte é valida
				var _lp = stdlib.toint(_m[0]);
				if(_lp<0||_lp>255) return(false);
				// verificar se mascara é valida
				var _mp = stdlib.toint(_m[1]);
				if(_mp<0||_mp>32) return(false);
			}
		}

		// usar expressao regular
		checklist[0] = '^((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){3}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})/([0-9]|[1-2]?[0-9]|[3][0-2])$';
		checklist[1] = '^([0-9]+\.[0-9]+\.[0-9]+\.[0-9]+)/([0-9]|[1-2]?[0-9]|[3][0-2])$';
		var errlist = {0:'[^0-9./]'};
		var j;
		for(j in errlist) if(stdlib.eregi(errlist[j], ipv4net)) return(false);
		var i;
		for(i in checklist) if(!stdlib.eregi(checklist[i], ipv4net)) return(false);
		return(true);
	}; vlib.net = vlib.ipv4net;

	// caracter - endereço ip
	vlib.ipv4_char = function(char){
		var truelist = { 0: '[0-9.]' }; var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}
	vlib.ip_char = vlib.ipv4_char;

	// caracter - endereço de rede (prefixo)
	vlib.ipv4net_char = function(char){
		var truelist = {
			0: '[0-9./]'
		};
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}
	vlib.net_char = vlib.ipv4net_char;

	// ipv6
	vlib.ipv6 = function(v6){
		var j = ipv6.read(v6);
		return j.valid;
	}
	vlib.ipv6_char = function(v6c){
		if(stdlib.eregi('[^a-f0-9:.]', v6c)) return false;
		return true;
	}

	// verificar se é um endereço IPv6 de rede sintaticamente correto
	vlib.ipv6net = function(ipv6net){

		var _m = stdlib.explode('/', ipv6net);
		if(stdlib.objcount(_m)!=2) return(false);
		if(_m[0]=='') return false;
		if(_m[1]=='') return false;

		// ipv6
		var _ipv6 = _m[0];
		var _plen = parseInt(_m[1], 10);
		if(_plen < 0 || _plen > 128) return false;
		if(!vlib.ipv6(_ipv6)) return false;

		return(true);
	}; vlib.net6 = vlib.ipv6net;

	vlib.ipv6net_char = function(v6n){
		if(stdlib.eregi('[^a-f0-9:./]', v6n)) return false;
		return true;
	}


	// IP, v4 ou v6
	vlib.dualstack = function(anyip){
		if(vlib.ipv4(anyip)) return(true);
		if(vlib.ipv6(anyip)) return(true);
		return(false);
	}
	// caracter de host, ip ou fqdn
	vlib.dualstack_char = function(char){
		if(vlib.ipv4_char(char)) return(true);
		if(vlib.ipv6_char(char)) return(true);
		return(false);
	}

	// host, ip ou fqdn
	vlib.host = function(host){
		if(vlib.ipv4(host)) return(true);
		if(vlib.ipv6(host)) return(true);
		if(vlib.fqdn(host)) return(true);
		return(false);
	}
	// caracter de host, ip ou fqdn
	vlib.host_char = function(char){
		if(vlib.ipv4_char(char)) return(true);
		if(vlib.ipv6_char(char)) return(true);
		if(vlib.fqdn_char(char)) return(true);
		return(false);
	}

	// verificar se é um endereço IP sintaticamente correto
	vlib.rfc1918 = function(ipv4){
		if(!vlib.ipv4(ipv4)) return(false);
		var _f = 0;
		
		var checklist = {};
		checklist[0] = '^172\.((1[6-9)|(2[0-9])|(3[0-2]))\.';
		checklist[1] = '^192\.168';
		checklist[2] = '^10\.';
		checklist[3] = '^169\.254';
		var _i;
		for(_i in checklist) if(stdlib.eregi(checklist[_i], ipv4)){ _f = 1; break; };
		if(_f) return(true);
		return(false);
	};





	// verificar se é um MAC Address sintaticamente correto
	vlib.mac = function(mac){
		var checklist = {};
		var _2b = '[A-F0-9][A-F0-9]';

		// formato plano, ex:  00AABBCCDDEE
		checklist[0] = '^'+_2b+""+_2b+""+_2b+""+_2b+""+_2b+""+_2b+'$';

		// formato comum, ex:  00:AA:BB:CC:DD:EE
		checklist[1] = '^'+_2b+":"+_2b+":"+_2b+":"+_2b+":"+_2b+":"+_2b+'$';

		// formato mikrotik/microsoft, ex:  00-AA-BB-CC-DD-EE
		checklist[2] = '^'+_2b+"-"+_2b+"-"+_2b+"-"+_2b+"-"+_2b+"-"+_2b+'$';

		// formato Cisco, ex:  00AABB-CCDDEE
		checklist[3] = '^'+_2b+_2b+_2b+"-"+_2b+_2b+_2b+'$';

		// procurar na lista de acertos
		var i;
		for(i in checklist) if(stdlib.eregi(checklist[i], mac)) return(true);
		return(false);
	}
	vlib.mac_char = function(char){
		var truelist = {
			0: '[a-z0-9:-]'
		};
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}

	
	
	// verificar se uma url é sintaticamente correta
	vlib.url = function(url){
		var checklist = {};
		checklist[0] = '[a-z0-9]+\\.(ad|ae|aero|af|ag|ai|al|am|an|ao|aq|ar|arpa|as|at|au|aw|az|ba|bb|bd|be|bf|bg|bh|bi|biz|bj|bm|bn|bo|br|bs|bt|bv|bw|by|bz|ca|cc|cd|cf|cg|ch|ci|ck|cl|cm|cn|co|com|coop|cr|cs|cu|cv|cx|cy|cz|de|dj|dk|dm|do|dz|ec|edu|ee|eg|eh|er|es|et|eu|fi|fj|fk|fm|fo|fr|ga|gb|gd|ge|gf|gh|gi|gl|gm|gn|gov|gp|gq|gr|gs|gt|gu|gw|gy|hk|hm|hn|hr|ht|hu|id|ie|il|in|info|int|io|iq|ir|is|it|jm|jo|jp|ke|kg|kh|ki|km|kn|kp|kr|kw|ky|kz|la|lb|lc|li|lk|lr|ls|lt|lu|lv|ly|ma|mc|md|mg|mh|mil|mk|ml|mm|mn|mo|mp|mq|mr|ms|mt|mu|museum|mv|mw|mx|my|mz|na|name|nc|ne|net|nf|ng|ni|nl|no|np|nr|nt|nu|nz|om|org|pa|pe|pf|pg|ph|pk|pl|pm|pn|pr|pro|ps|pt|pw|py|qa|re|ro|ru|rw|sa|sb|sc|sd|se|sg|sh|si|sj|sk|sl|sm|sn|so|sr|st|su|sv|sy|sz|tc|td|tf|tg|th|tj|tk|tm|tn|to|tp|tr|tt|tv|tw|tz|ua|ug|uk|um|us|uy|uz|va|vc|ve|vg|vi|vn|vu|wf|ws|ye|yt|yu|za|zm|zw)/?$';
		checklist[1] = '^(http[s]'+'?:/'+'/|ftp:/'+'/)?([a-z0-9]+\\.)?';
		checklist[2] = '[a-z0-9]+\\.[a-z0-9]+';
		var errlist = {
			0:'@',
			1: '\\.\\.',
			2: '^[_.-]',
			3: '[_.-]$',
			4: '^[a-z0-9]+$'
		};
		var j;
		for(j in errlist) if(stdlib.eregi(errlist[j], url)) return(false);
		var i;
		for(i in checklist) if(!stdlib.eregi(checklist[i], url)) return(false);
		return(true);
	}
	vlib.url_char = function(char){
		var truelist = {
			0: '[0-9a-z:./-]'
		};
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}
	
	
	// verificar se uma FQDN é sintaticamente correta
	vlib.fqdn = function(fqdn){
		if(fqdn=='') return(false);
		if(vlib.ipv4(fqdn)) return(true);
		var truelist = {};
		truelist[0] = '[a-z0-9]+\\.(ad|ae|aero|af|ag|ai|al|am|an|ao|aq|ar|arpa|as|at|au|aw|az|ba|bb|bd|be|bf|bg|bh|bi|biz|bj|bm|bn|bo|br|bs|bt|bv|bw|by|bz|ca|cc|cd|cf|cg|ch|ci|ck|cl|cm|cn|co|com|coop|cr|cs|cu|cv|cx|cy|cz|de|dj|dk|dm|do|dz|ec|edu|ee|eg|eh|er|es|et|eu|fi|fj|fk|fm|fo|fr|ga|gb|gd|ge|gf|gh|gi|gl|gm|gn|gov|gp|gq|gr|gs|gt|gu|gw|gy|hk|hm|hn|hr|ht|hu|id|ie|il|in|info|int|io|iq|ir|is|it|jm|jo|jp|ke|kg|kh|ki|km|kn|kp|kr|kw|ky|kz|la|lb|lc|li|lk|lr|ls|lt|lu|lv|ly|ma|mc|md|mg|mh|mil|mk|ml|mm|mn|mo|mp|mq|mr|ms|mt|mu|museum|mv|mw|mx|my|mz|na|name|nc|ne|net|nf|ng|ni|nl|no|np|nr|nt|nu|nz|om|org|pa|pe|pf|pg|ph|pk|pl|pm|pn|pr|pro|ps|pt|pw|py|qa|re|ro|ru|rw|sa|sb|sc|sd|se|sg|sh|si|sj|sk|sl|sm|sn|so|sr|st|su|sv|sy|sz|tc|td|tf|tg|th|tj|tk|tm|tn|to|tp|tr|tt|tv|tw|tz|ua|ug|uk|um|us|uy|uz|va|vc|ve|vg|vi|vn|vu|wf|ws|ye|yt|yu|za|zm|zw)/?$';
		truelist[1] = '^(http[s]?:/'+'/|ftp:/'+'/)?([a-z0-9]+\\.)?';
		truelist[2] = '[a-z0-9]+\\.[a-z0-9]+';
		var errlist = {
			0: '^[.-]',
			1: '[@.-]$',
			2: '^[_.-]$'
		};
		var checklist = {
			0: '^[a-z0-9-]+(\\.[a-z0-9-]+)+$'
		};
		var j;
		for(j in errlist) if(stdlib.eregi(errlist[j], fqdn)) return(false);
		var i;
		for(i in checklist) if(!stdlib.eregi(checklist[i], fqdn)) return(false);
		var k;
		for(k in truelist) if(stdlib.eregi(truelist[k], fqdn)) return(true);
		return(true);
	}
	vlib.fqdn_char = function(char){
		var truelist = {
			0: '[0-9a-z.-]'
		};
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}
	
	// verificar se um numero
	vlib.number = function(number){
		var checklist = {
			0: '^[0-9]+$'
		};
		var errlist = {
			0: '[a-z@_-]'
		};
		var j;
		for(j in errlist) if(stdlib.eregi(errlist[j], number)) return(false);
		var i;
		for(i in checklist) if(!stdlib.eregi(checklist[i], number)) return(false);
		return(true);
	}
	vlib.number_char = function(char){
		var truelist = {
			0: '[0-9]'
		};
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}


	// verificar se um numero ou string é valido como medida de tempo
	vlib.time = function(_time){
		_time=stdlib.trim(_time);
		var checklist = {};

		// apenas segundos
		if(stdlib.eregi('^[0-9]+$', _time)) return(1);

		// tipo minutos e segundos 
		if(stdlib.eregi('^([0-9]+):(([0-5][0-9])|([0-9]))$', _time)) return(2);

		// tipo hora minutos e segundos 
		if(stdlib.eregi('^([0-9]+):(([0-5][0-9])|([0-9])):(([0-5][0-9])|([0-9]))$', _time)) return(3);

		// se a leitura para segundos retornar verdadeiro, considerar valido
		if(time.readseconds(_time)) return(4);

		// qualquer outro tipo é invalido
		return(0);
	}
	vlib.time_char = function(char){
		if(stdlib.eregi('[0-9 dhMsw:]', char)) return(true);
		return(false);
	}


	// verificar se um numero com representacao decimal correto
	vlib.float = function(number){
		var checklist = {0: '^-?([0-9]+(,|\\.))?[0-9]+$'};
		var errlist = {0: '[a-z@_-]'};
		var j;
		for(j in errlist) if(stdlib.eregi(errlist[j], number)) return(false);
		var i;
		for(i in checklist) if(!stdlib.eregi(checklist[i], number)) return(false);
		return(true);
	}
	vlib.float_char = function(char){
		var truelist = {0:'[0-9,.]'};
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}
	
	// verificar se um numero com representacao decimal correto
	vlib.money = function(money){
		if(vlib.number(money)) return(1);
		var truelist = {};
		var cents = '(,[0-9]{1,2})?';
		truelist[0] = '^[0-9]+'+cents+'$';
		truelist[1] = '[0-9]{1-3}\\.([0-9]{3}\\.)+[0-9]{3}'+cents+'$'; // 12.293.291,19 ou 12.293.293.291,01
		truelist[2] = '[0-9]+\\.[0-9]{3}'+cents+'$'; // 12.291,99 ou 29283891.191,37
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], money)) return(true);
		return(false);
	}
	vlib.money_char = function(char){
		var truelist = {0:'[0-9,.]'};
		var j;
		for(j in truelist) if(stdlib.eregi(truelist[j], char)) return(true);
		return(false);
	}

	// verificar se é um nome completo
	vlib.fullname = function(fullname){
		fullname = stdlib.trim(fullname);
		var _r = false;
		if(stdlib.strpos(fullname, ' ')) _r = true;
		return(_r);
	}

	// verificar se é uma palavra continua, sem espaco
	vlib.oneword = function(_oneword){
		_oneword = stdlib.trim(_oneword);
		var _r = true;
		if(stdlib.strpos(_oneword, ' ')) _r = false;
		return(_r);
	}

	/* ajustar tipo de critica do campo, resolver apelidos */
	vlib.type_resolv = function(_itype){
		var _otype = stdlib.trim(_itype);

		/*
			text: textbox comum
			textarea: area de texto livre
			fullname: nome com pelo menos duas palavras
			oneword: palavra com qualquer caracter, sem espaco entre letras
			password [pass senha]: campo de senha
			url: campo para url
			email: campo para e-mail
			twitter: endereco de login twitter
			login: (username + email)
			username: campo para nome de usuario

			fqdn: [domainname] nome de dominio DNS ou nome de host completo

			ipv4: [ip inet] endereco IPv4
			ipv6: [ip6 inet6 six] endereco IPv6
			net4: [net prefix prefix4] prefixo de rede IPv4
			net6: [prefix6] prefixo de rede IPv6
			ipv4hn: [ipn ipv4nh] endereco IPv4 ou prefixo de rede IPv4
			ipv6hn: [ipv6nh ip6n ipn6 ipnv6] endereco IPv6 ou prefixo de rede IPv6
			
			ip46: [ip64 ipv4ipv6 ipv6ipv4] endereco IPv4 ou endereco IPv6
			net46: [net64 ipn64] prefixo IPv4 ou prefixo IPv6

			ipv46hn: endereco IPv4 ou IPv6 ou prefixo de rede IPv4 ou IPv6

			host4: [host] endereco IPv4 ou FQDN
			host6: endereco IPv6 ou FQDN
			host46: endereco IPv4, endereco IPv6 ou FQDN

			mac: [macaddress mac-address] endereco MAC

			number: apenas numero
			float: numero com ponto flutuante
			money: valor monetario
			checked: valida apenas se o checkbox for marcado
			unchecked: valida apenas se o checkbox estiver desmarcado

			time: tipo tempo convertido em segundos

			date: [data calendar] texto com picker de calendario

		*/

		/* criticar tipo */
		switch(_otype){
			// REDE
			case 'domainname': case 'fqdn': _otype = 'fqdn'; break;
			case 'ipv4': case 'ip': case 'inet': _otype = 'ipv4'; break;
			case 'ipv6': case 'ip6': case 'six': case 'inet6': _otype = 'ipv6'; break;
			case 'net4': case 'net': case 'prefix': case 'prefix4': _otype = 'net4'; break;
			case 'net6': case 'prefix6': _otype = 'net6'; break;
			case 'ipv4hn': case 'ipv4nh': case 'ipn': _otype = 'ipv4hn'; break;
			case 'ipv6hn': case 'ipv6nh': case 'ip6n': case 'ipn6': case 'ipnv6': _otype = 'ipv6hn'; break;
			case 'ipv46hn': case 'ipv64hn': case 'ipn46n': _otype = 'ipv46hn'; break;

			case 'ip46': case 'ip64': case 'ipv4ipv6': case 'ipv6ipv4': case 'dualstack': _otype = 'ip46'; break;
			case 'net46': case 'net64': case 'ipn64': _otype = 'net46'; break;
			case 'host4': case 'host': _otype = 'host4'; break;
			case 'host6': case 'hostipv6': _otype = 'host6'; break;
			case 'host46': case 'hostipv4ipv6': case 'hostipv6ipv4': _otype = 'host46'; break;
			case 'mac': case 'macaddress': case 'mac-address': _otype = 'mac'; break;

			// DADOS DE USUARIO, tipos corretos
			case 'password': case 'pass': case 'senha': _otype = 'password'; break;
			case 'login':
			case 'username':
			case 'email':
			case 'twitter':
			case 'fqdn':
			case 'number':
			case 'float':
			case 'fullname':
			case 'oneword':
			case 'checked':
			case 'unchecked':
			case 'url':
			case 'textarea':
				break;

		// DADOS DE TEMPO/CALENDARIO
			case 'time': case 'stime': case 'seconds': _otype = 'time'; break;
			case 'date': case 'data': case 'calendar': _otype = 'date'; break;

		// dinheiro
			case 'money':
			case 'dinheiro':
				_otype = 'money';
				break;

		/* tipo nao especificado, usar default */
			case 'text':
			default:
				_otype = 'text';
				break;
		}
		return _otype;
	}

	/* tipo de objeto para validacao de texto */
	vlib.properties = function(joinobj){
		var obj = {
			/*
				text: textbox comum
				textarea: area de texto
				password: campo de senha
				url: campo para url
				username: campo para nome de usuario
				email: campo para e-mail
				twitter: endereco de login twitter

				login: (username + email)
				number: apenas numero
				float: numero com ponto flutuante
				money: valor monetario
				fullname: nome com pelo menos duas palavras
				oneword: palavra continua, sem espaco entre letras
				checked: valida apenas se o checkbox for marcado
				unchecked: valida apenas se o checkbox estiver desmarcado

				fqdn: [domainname] nome de dominio DNS ou nome de host completo

				ipv4: [ip inet] endereco IPv4
				ipv6: [ip6 inet6] endereco IPv6
				net4: [net prefix prefix4] prefixo de rede IPv4
				net6: [prefix6] prefixo de rede IPv6
				ipv4hn: [ipv4nh ipn] endereco IPv4 ou prefixo de rede IPv4
				ipv6hn: [ipv4nh ip6n ipn6 ipnv6] endereco IPv6 ou prefixo de rede IPv6
				
				ip46: [ip64 ipv4ipv6 ipv6ipv4] endereco IPv4 ou endereco IPv6
				net46: [net64 ipn64] prefixo IPv4 ou prefixo IPv6

				ipv46hn: endereco IPv4 ou IPv6 ou prefixo de rede IPv4 ou IPv6

				host4: [host] endereco IPv4 ou FQDN
				host6: endereco IPv6 ou FQDN
				host46: endereco IPv4, endereco IPv6 ou FQDN

				mac: [macaddress mac-address] endereco MAC

			*/
			type: 'text',
			debug: false,
			
			/* tamanho minimo e maximo do campo */
			min: 0,
			max: 0,
			step: 1,		// spinner step
			
			/*
				conversoes maiuculas/minusculas
				-1: nao mexer
				 0: proibir (reverter para inverso)
				 1: aplicar
			
			*/
			lower: -1,
			upper: -1,
	
			/*
				valida existencia de tipos de caracteres
				
				-1: tanto faz
				 0: nunca, nao pode ter
				 1: obrigatorio, deve ter
	
			*/
			need_number: -1,		/* requer numero? */
			need_alpha: -1,		/* requer alfabetico (a-z ou A-Z)? */
			need_special: -1,		/* requer caracter especial? */
			need_upper: -1,		/* requer alfabetico maiusculo? */
			need_lower: -1,		/* requer alfabetico minusculo? */
			need_under: -1,		/* requer underline? */
			need_space: -1,		/* precisa de espaco? */
			need_dot  : -1,		/* precisa de ponto? */
	
			/*
				campo opcional?
				 0: nao é opcional, precisa ser preenchido
				 1: pode fica em branco sem problemas
			*/
			optional: -1,
			
			/* expressao regular do programador */
			regex: '',
			
			/* funcao personalizada do programador */
			call: false

		};

		/* importar propriedades do parametro */
		if('object'==typeof(joinobj)) for(_kx in joinobj) obj[_kx]=joinobj[_kx];

		/* exigencias no texto */
		if(obj.need_number  !=-1 && obj.need_number!=0  && obj.need_number!=1) obj.need_number = -1;
		if(obj.need_alpha   !=-1 && obj.need_alpha !=0  && obj.need_alpha!=1) obj.need_alpha = -1;
		if(obj.need_special !=-1 && obj.need_special!=0 && obj.need_special!=1) obj.need_special = -1;
		if(obj.need_upper   !=-1 && obj.need_upper!=0   && obj.need_upper!=1) obj.need_upper = -1;
		if(obj.need_lower   !=-1 && obj.need_lower!=0   && obj.need_lower!=1) obj.need_lower = -1;
		if(obj.need_under   !=-1 && obj.need_under!=0   && obj.need_under!=1) obj.need_under = -1;
		if(obj.need_space   !=-1 && obj.need_space!=0   && obj.need_space!=1) obj.need_space = -1;
		if(obj.need_dot     !=-1 && obj.need_dot  !=0   && obj.need_dot  !=1) obj.need_dot   = -1;

		// entradas do programador
		obj.regex = stdlib.trim(obj.regex);
		if('function'!=typeof(obj.call)) obj.call = false;

		/* critica de valor presente */
		obj.optional = stdlib.toint(obj.optional);
		if(obj.optional!=0 && obj.optional!=1) obj.optional = 0;

		/* criticar tipo */
		obj.type = vlib.type_resolv(obj.type);

		/* maximos */
		obj.step = stdlib.toint(obj.step);if(!obj.step)obj.step=1;
		obj.min = stdlib.toint(obj.min);
		obj.max = stdlib.toint(obj.max);
		if(obj.min && obj.max){
			var _a = obj.min;
			var _b = obj.max;
			if(_a > _b){
				// trocar valores
				obj.min = _b;
				obj.max = _a;
			}
		}
		
		/*
			conversoes maiuculas/minusculas
			-1 = nao mexer
			 0 = proibir (reverter para inverso)
			 1 = aplicar
		
		*/
		/* criticar conversao minisculas/maiusculas */
		if(obj.lower !=-1 && obj.lower!=0  && obj.lower!=1) obj.lower = -1;
		if(obj.upper !=-1 && obj.upper!=0  && obj.upper!=1) obj.upper = -1;
		// empate? vence o menor!
		if( obj.upper !=-1 && obj.upper==obj.lower ){ obj.upper = 0; obj.lower = 1; }
		// proibicao de maiusculas
		if(obj.upper == 0) obj.lower = 1;
		// proibicao de minusculas
		if(obj.lower == 0) obj.upper = 1;
		// ordenar minusculas
		if(obj.lower==1) obj.upper = 0;
		// ordenar musculas
		if(obj.upper==1) obj.lower = 0;
		// desativar exigencias em caso de conversoes maiusculas/minusculas
		if( obj.upper == 1 || obj.lower == 1 ){
			obj.need_upper = -1;
			obj.need_lower = -1;
		}
		return(obj);
	}







/* ------------------------------------- VALIDADORES --------------------------------- */

	/* testadores de caracteres presentes */
	vlib.have_number = function(_str){
		return(stdlib.ereg("[0-9]", _str));
	}
	vlib.have_alpha = function(_str){
		return(stdlib.ereg("[A-Za-z]", _str));
	}
	vlib.have_special = function(_str){
		var _special = 0;
		var _esp = {
			0:'',
			1:'.',   2:'-',   3:'!',
			4:'#',   5:'$',   6:'%',
			7:'~',   8:'^',   9:'*',
			10:'_', 11:'+',  12:'=',
			13:'<', 14:'>',  15:',',
			16:'/', 17:'\\', 18:'}',
			19:'{', 20:']',  21:'[',
			22:'@', 23:'|',  24:'&',
			25:')', 26:'(',  27:';',
			28:':', 29:'?'
		};
		for(_i in _esp){
			var _s = _esp[_i];
			//if(_s=='') continue;
			if(stdlib.instr(' '+_str, _s)){ _special =_i; break;}
		}
		return(_special);
	}
	vlib.have_upper = function(_str){
		return(stdlib.ereg("[A-Z]", _str));
	}
	vlib.have_lower = function(_str){
		return(stdlib.ereg("[a-z]", _str));
	}
	vlib.have_under = function(_str){
		return(stdlib.ereg("[_]", _str));
	}
	vlib.have_space = function(_str){
		return(stdlib.ereg("[ ]", _str));
	}
	vlib.have_dot = function(_str){
		return(stdlib.ereg("[.]", _str));
	}


	/* autenticar string/char em objeto validador */
	vlib.test = function(_str, _config){
		
		// garantir sanidade do objeto configurador de validacao
		_config = vlib.properties(_config);
		var _vtype = vlib.type_resolv(_config.type);
		var _len = stdlib.strlen(_str);

		//stdlib.debug("VLIB.TEST: "+_str+" type="+_vtype+" object="+stdlib.debugobj(_config), true);
		//stdlib.set_html('info', stdlib.debugobj(_config));

		// nao implicar com permissao de campo vazio
		if(_config.optional && stdlib.trim(_str)=='') return(0);

		// testes de interrupção: regex e call
		if(_config.regex != ''){
			var _r = stdlib.eregi(_config.regex, _str);
			if(!_r) return(101);
		}

		// testar opcional
		if('function'==typeof(_config.call)){
			var _r = stdlib.toint(_config.call(_str, _config));
			if(_r) return(110+_r);
		}

		// executar lower e upper
		if(_config.lower==1) _str = stdlib.strtolower(_str);
		if(_config.upper==1) _str = stdlib.strtoupper(_str);

		// - autenticar presenca de caracteres
		var _need_ok = 1;
		var _prop;
		for(_prop in _config){
			// propriedade need_*
			if(!stdlib.strpos("_"+_prop, "need_")) continue;
			var _v = _config[_prop];
			if(_v<0) continue;
			var _have = 0;
			var _code = 0;
			// procurar tipo correto de detector
			switch(_prop){
				case 'need_number': _have = vlib.have_number(_str); _code=11; break;
				case 'need_alpha': _have = vlib.have_alpha(_str); _code=12; break;
				case 'need_special': _have = vlib.have_special(_str); _code=13; break;
				case 'need_upper': _have = vlib.have_upper(_str); _code=14; break;
				case 'need_lower': _have = vlib.have_lower(_str); _code=15; break;
				case 'need_under': _have = vlib.have_under(_str); _code=16; break;
				case 'need_space': _have = vlib.have_space(_str); _code=17; break;
				case 'need_dot': _have = vlib.have_dot(_str); _code=18; break;
			}
			_need_ok = (_v? (_have?1:0) : (_have?0:1) );
			if(!_need_ok) return(_code);
		}

		// tamanhas minimos e maximos
		switch(_vtype){
			case 'number':
			case 'float':
				var _num = stdlib.toint(_str);
				//stdlib.debug("number test n="+_str+"/"+_num+" min="+_config.min+" max="+_config.max, true);
				if(_config.min && _num < _config.min) return(31);
				if(_config.max && _num > _config.max) return(32);
				break;

			default:
				// tamanhos minimo e maximo para string
				if(_config.min) if(_len < _config.min) return(31);
				if(_config.max) if(_len > _config.max) return(32);
		}

		// critica de tipo
		var _typecheck = 0;
		switch(_vtype){
			// texto livre
			case 'textarea': case 'text': case 'password': case 'date': break;

			// Dados basicos
			case 'username': if(!vlib.username(_str)) _typecheck = 101; break;
			case 'email': if(!vlib.email(_str)) _typecheck = 102; break;
			case 'login': if(!vlib.login(_str)) _typecheck = 103; break;
			case 'twitter': if(!vlib.twitter(_str)) _typecheck = 104; break;
			case 'fullname': if(!vlib.fullname(_str)) _typecheck = 105; break;
			case 'oneword': if(!vlib.oneword(_str)) _typecheck = 105; break;
			case 'number': if(!vlib.number(_str)) _typecheck = 106; break;
			case 'float': if(!vlib.float(_str)) _typecheck = 107; break;
			case 'time': if(!vlib.time(_str)) _typecheck = 108; break;

			case 'url': if(!vlib.url(_str)) _typecheck = 109; break;
			case 'fqdn': if(!vlib.fqdn(_str)) _typecheck = 110; break;
			case 'ipv4': if(!vlib.ipv4(_str)) _typecheck = 111; break;
			case 'ipv6': if(!vlib.ipv6(_str)) _typecheck = 112; break;
			case 'net4': if(!vlib.ipv4net(_str)) _typecheck = 113; break;
			case 'net6': if(!vlib.ipv6net(_str)) _typecheck = 114; break;

			case 'ipv4hn': if(!vlib.ipv4(_str)&&!vlib.ipv4net(_str)) _typecheck = 115; break;
			case 'ipv6hn': if(!vlib.ipv6(_str)&&!vlib.ipv6net(_str)) _typecheck = 116; break;
			case 'ip46': if(!vlib.ipv4(_str)&&!vlib.ipv6(_str)) _typecheck = 117; break;
			case 'net46': if(!vlib.ipv4net(_str)&&!vlib.ipv6net(_str)) _typecheck = 118; break;

			case 'host4': if(!vlib.ipv4(_str)&&!vlib.fqdn(_str)) _typecheck = 119; break;
			case 'host6': if(!vlib.ipv6(_str)&&!vlib.fqdn(_str)) _typecheck = 120; break;
			case 'host46': if(!vlib.ipv4(_str)&&!vlib.ipv6(_str)&&!vlib.fqdn(_str)) _typecheck = 121; break;
			case 'mac': if(!vlib.mac(_str)) _typecheck = 122; break;

			case 'money': if(!vlib.money(_str)) _typecheck = 123; break;

			case 'ipv46hn':
				if( !vlib.ipv4net(_str) && !vlib.ipv6net(_str) && !vlib.ipv4(_str) && !vlib.ipv6(_str) ) _typecheck = 129;
				break;

		}

		// nao opcional vazio
		if(!_config.optional && stdlib.trim(_str)=='') return(2);
		// se nada desabonar, autorizar!
		return(_typecheck);
	}

	// testar caracter com retorno boleano
	vlib.xxchar = function(_char, _cfg){
		var _n = vlib.test_char(_char, _cfg);
		return _n ? true : false;
	}

	/* valida se um caracter é apto a ser usado, retorno boleano */
	// DUPLICADA
	vlib.char = function(_char, _cfg){
		// validas nas configuracoes de exigencias
		var _vtype = vlib.type_resolv(_cfg.type);
		var _stdno = 0;
		//var _t = vlib.ipv4_char(_char)||vlib.ipv4net_char(_char);
		//stdlib.logit("vlib.char: ["+_char+"] vtype["+_vtype+"] t=["+_t+"]");
		switch(_vtype){
			// Dados basicos
			case 'password': _stdno = 0; break;
			case 'username': _stdno = vlib.username_char(_char) ? 0 : 401; break;
			case 'email': _stdno = vlib.email_char(_char) ? 0 : 402; break;
			case 'login': _stdno = vlib.login_char(_char) ? 0 : 403; break;
			case 'twitter': _stdno = vlib.twitter_char(_char) ? 0 : 404; break;
			case 'fullname': _stdno = 0; break;
			case 'oneword': _stdno = (_char==' ' ? 1 : 0); break;
			case 'url': _stdno = vlib.url_char(_char) ? 0 : 405; break;
			case 'number': _stdno = vlib.number_char(_char) ? 0 : 406; break;
			case 'float': _stdno = vlib.float_char(_char ? 0 : 407); break;
			case 'time': _stdno = 0; break;
			case 'fqdn': _stdno = vlib.fqdn_char(_char) ? 0 : 408; break;
			case 'ipv4': _stdno = vlib.ipv4_char(_char) ? 0 : 409; break;
			case 'ipv6': _stdno = vlib.ipv6_char(_char) ? 0 : 410; break;
			case 'net4': _stdno = vlib.ipv4net_char(_char) ? 0 : 411; break;
			case 'net6': _stdno = vlib.ipv6net_char(_char) ? 0 : 412; break;
			case 'ipv4hn': _stdno = (vlib.ipv4_char(_char) || vlib.ipv4net_char(_char)) ? 0 : 413; break;
			case 'ipv6hn': _stdno = (vlib.ipv6_char(_char) || vlib.ipv6net_char(_char)) ? 0 : 414; break;
			case 'ip46': _stdno = (vlib.ipv4_char(_char) || vlib.ipv6_char(_char)) ? 0 : 415; break;
			case 'net46': _stdno = (vlib.ipv6net_char(_char) || vlib.ipv4net_char(_char)) ? 0 : 416; break;
			case 'host4': _stdno = (vlib.ipv4_char(_char) || vlib.fqdn_char(_char)) ? 0 : 417; break;
			case 'host6': _stdno = (vlib.ipv6_char(_char) || vlib.fqdn_char(_char)) ? 0 : 418; break;
			case 'host46': _stdno = (vlib.ipv4_char(_char) || vlib.ipv6_char(_char) || vlib.fqdn_char(_char)) ? 0 : 419; break;
			case 'mac': _stdno = (vlib.mac_char(_char)) ? 0 : 420; break;
			case 'money': _stdno = vlib.money_char(_char) ? 0 : 421; break;

			case 'ipv46hn': _stdno = ( vlib.ipv6net_char(_char) || vlib.ipv4net_char(_char) || vlib.ipv4_char(_char) || vlib.ipv6_char(_char)) ? 0 : 429; break;
		}
		return _stdno;
	}
	vlib.test_char = vlib.char;





