
/* validacao de numeros geograficos (pais/estado) */




// validacoes geograficas
geov = {};

// brazil
geov.brazil = {};

	// validacao de CPF
	geov.brazil.cpf = function(_str){

		// limpar e deixar apeans numeros
		_str = stdlib.trim(_str);
		var _no = {0:".", 1:"-", 2:"/", 3:"\\", 4:",", 5:"-", 6:"=", 7:" "};
		for(var _ix in _no) _str = stdlib.str_replace(_no[_ix], "", _str);
		var _len = stdlib.strlen(_str);	
		// tamanho errado
		if(_len!=11) return(1);
		// validar digitos verificadores
		var _nums = _str.substr(0, 9);
		// digitos que o usuario digitou
		var _ud1 = stdlib.toint(_str.substr(9,1));
		var _ud2 = stdlib.toint(_str.substr(10,1));
	
		// ------------------- calcular digitos verificadores
		var _n = {};
		var _i;
		var _sum = 0;
		// coleta
		for(_i=0;_i<9;_i++) _n[_i] = _nums.substr(_i,1);
	
		// primeiro digito
		var _x = 10;
		for(_i in _n) _sum += (_x--) * _n[_i];
		var _d1 = 11 - stdlib.mod(_sum, 11);
		if (_d1>=10) _d1 = 0;
		// segundo digito
		_sum = 0;
		_x = 11;
		_n[9] = _d1;
		for(_i in _n) _sum += (_x--) * _n[_i];
		var _d2 = 11 - stdlib.mod(_sum, 11);
		if (_d2>=10) _d2 = 0;
	
		// testar
		if(_d1==_ud1 && _d2==_ud2) return(0);
		//stdlib.set_html('info', "D1=["+_d1+"/"+_ud1+"] D2=["+_d2+"/"+_ud2+"]");
		return(1);
	}
	// validacao de CNPJ
	geov.brazil.cnpj = function(_str){
	
		// limpar e deixar apeans numeros
		_str = stdlib.trim(_str);
		var _no = {0:".", 1:"-", 2:"/", 3:"\\", 4:",", 5:"-", 6:"=", 7:" "};
		for(var _ix in _no) _str = stdlib.str_replace(_no[_ix], "", _str);
		var _len = stdlib.strlen(_str);	
		if(_len==15) _str = _str.substr(1, _len--);
		// tamanho errado
		if(_len!=14) return(1);
		// validar digitos verificadores
		var _nums = _str.substr(0, 12);
		// digitos que o usuario digitou
		var _ud1 = stdlib.toint(_str.substr(12,1));
		var _ud2 = stdlib.toint(_str.substr(13,1));
	
		// ------------------- calcular digitos verificadores
		var _n = {};
		var _i;
		var _sum = 0;
		// coleta
		for(_i=0;_i<12;_i++) _n[_i] = _nums.substr(_i,1);
	
		// primeiro digito
		var _x = 6;
		for(_i in _n) _sum += (--_x<2?_x=9:_x) * _n[_i];
		var _d1 = 11 - stdlib.mod(_sum, 11);
		if (_d1>=10) _d1 = 0;
		// segundo digito
		_sum = 0;
		_x = 7;
		_n[12] = _d1;
		for(_i in _n) _sum += (--_x<2?_x=9:_x) * _n[_i];
		var _d2 = 11 - stdlib.mod(_sum, 11);
		if (_d2>=10) _d2 = 0;
	
		// testar
		if(_d1==_ud1 && _d2==_ud2) return(0);
		return(2);
	}
	
	

