/*

	Biblioteca de manipulacao de enderecos IPv6

*/

ipv6={};

// converster para inteiro independente do tipo
ipv6.toint = function(_mixed_var){
	var _n = 0;
	switch(typeof(_mixed_var)){
		case 'number': case 'string': _n = parseInt(_mixed_var, 10); break;
		case 'boolean': _n = (_mixed_var?1:0);break;
		case 'object': case 'function': _n = 1; break;
	}
	if(isNaN(_n)) _n = 0;
	return _n ;
};

// converter letras para minusculas
ipv6.strtolower = function(_string){
	if(typeof(_string)!='string') _string=_string.toString();
	return _string.toLowerCase();
};

// tamanho da string
ipv6.strlen = function(_string){
	if('string'!=typeof(_string)) _string = _string.toString();
	return _string.length;
};

// obter parte da string
ipv6.substr = function(str, start, len) {
	var i = 0;var allBMP = true;var es = 0;var el = 0;var se = 0; var ret = '';
	str += ''; var end = str.length;
	if (start < 0)start += end;
	end = ('undefined' == typeof(len) ? end : (len < 0 ? len + end : len + start));
	return start >= str.length || start < 0 || start > end ? !1 : str.slice(start, end);
};


// funcoes basicas de utilidades
ipv6.eregi = function(_ereg, _context_string){
	if(typeof(_context_string)=='string'){
		_ereg = ipv6.strtolower(_ereg);
		_context_string = ipv6.strtolower(_context_string);
		var _loc1 = new RegExp(_ereg);
		if(_context_string.match(_loc1)) return 1;
	}
	return 0;
};

// converter decimal para hexadecimal
ipv6.dec2hex = function(_dec){_dec = ipv6.toint(_dec);return _dec.toString(16);};

// converter hexadecimal para decimal
ipv6.hex2dec = function(_hex){return ipv6.toint(parseInt(_hex, 16));};

// remover bytes inuteis a esquerda
ipv6.ltrim = function(_string,_tbyte){
	if('undefined'==typeof(_tbyte)) _tbyte = " ";
	while(_string.charAt(0)==_tbyte)_string=_string.replace(_string.charAt(0),"");
	return _string;
};


// informacoes de um IPv6
ipv6.info = function(){
	var r = {
		valid: 0,				// sintaticamente valido?
		errno: 0,				// codigo de erro em interpretacao
		error: '',				// erro de interpretacao
		input: '',				// entrada informada
		tokens: {},				// tokens lidos na string de entrada,
								// 0=string/hexadecmal,1=codigo(::=4,:=3,.=2,hex=1,dec=0),2=decimal numerico
		tcount: 0,				// contagem de tokens
		ipv6: '',				// endereco IPv6 interpretado
		format: {
			full: '',			// endereco hexadecimal completo  000a:000b:000c:000d:0000:1111:1277:3433
			short: '',			// endereco hexadecimal resumido  0a:0b:0c:0d::1111:1277:3433
			end4: '',			// endereco hexadecimal terminado com notacao ipv4 0a:0b:0c:0d::1111:18.119.52.51
			dec: '',			// endereco decimal separado por pontos 0.10.0.11.0.12.13.0.0.17.17.18.119.52.51
			rev: '',			// endereco para dns-reverso 33.34.77.12.11.11.0.0.0d.0c.0b.0a.in-addr.arpa
			hex: '',			// endereco hexadecimal completo sem separadores 000a000b000c000d0000111112773433
			bin: ''				// endereco binario 0001010101010101000101001101010110011010101011001011101101010 (...) 001001001010
		},
		port: -1,
		bytes: {0:0,1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0,11:0,12:0,13:0,14:0,15:0}
	};
	return r;
}

// recebe lista de bytes (16 em hexadecimal) e retorna objeto 'format' do objeto 'info' com valores formatados
ipv6.format = function(bytes){
	var _format = {full: '',short: '',end4: '',dec: '',rev: '',hex: '',bin: ''};
	var _sc = 0;
	for(var k = 0; k < 16; k++){
		var _byte = bytes[k];
		var _dec = ipv6.hex2dec(_byte);
		var _lh = ipv6.ltrim(_byte, '0');
		// adicionar separador
		if(_sc==2){ _format.full += ':'; _sc=0; }
		_sc++;
		if(k) _format.dec += '.';
		// incrementar bytes
		_format.full += _byte;
		_format.dec += _dec;
		_format.hex += _byte;
	}
	// modo resumido
	var _jumpc = 0; // salto utilizado? 0=nao, 1=sim, 2=passou
	for(var j = 0; j < 16; j+=2){
		var _bytea = ipv6.ltrim(bytes[j], '0');
		var _byteb = bytes[j+1];
		var _hex = ipv6.ltrim(_bytea + _byteb, '0');
	
		// salto ja usado, nao pode ser vazio
		if(_jumpc==2) _hex = '0';
		_format.short += _hex;

		// instalar separador
		if(j < 14){
			// oportunidade para salto
			switch(_jumpc){
				case 2: _format.short += ':'; break;
				case 1: if(_hex!='') _jumpc=2; break;
				case 0: if(_hex==''){ _format.short += ':'; _jumpc=1; }else _format.short += ':'; break;
			}
		}
	}
	// modo reverso byte a byte
	for(var j = 15; j >= 0; j--){
		var _byte = ipv6.ltrim(bytes[j], '0'); if(_byte=='')_byte='0';
		_format.rev += (j<15?'.':'')+_byte;
	}
	return _format;
}

// recebe string e interpreta IPv6 contido nela
ipv6.read = function(v6){
	
	var info = ipv6.info();
	info.input = v6;

	// apenas caracteres permitidos podem ser processados
	if(ipv6.eregi('[^a-f0-9:.]', v6)){ info.errno=1;info.error='only [a-z0-9:.] allowed';return info;}

	// quebrar ip e processar partes
	var ip6len = ipv6.strlen(v6);
	//var bytes = {0:'', 1:'', 2:'', 3:'', 4:'', 5:'', 6:'', 7:'', 8:'', 9:'', 10:'', 11:'', 12:'', 13:'', 14:'', 15:'' };

	// ipv4 no final do ipv6
	var v4 = {};
	var readmode = 0;		// 0 = hex, 1=decimal (ipv4)
	var decfound = 0; 		// 0 = nao encontrado, 1=leitura decimal ipv4 encontrada
	var dectoken = 0;		// posicao do primeiro byte lido em modo decimal
	var decsum = 0;			// soma dos numeros decimais ipv4

	//var tohex = { 0:0, 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:'', 10:'', 11:'', 12:'', 13:'', 14:'', 15:'' };
	var cindex = 0;			// indice do array de bytes
	var sepcount = 0;		//contador de separadores
	var bcount = 0;			// contador de bytes
	var jumpc = 0;			// contador de saltos (sempre 0 ou 1, qualquer acima disso significa duplo salto)
	var jumpidx = 0;		// posicao no array de bytes do marcador de salto
	var jumpnumspos = 0;	// contador de bytes lidos apos o jump
	var jumpnumspre = 0;	// contador de bytes lidos antes o jump
	var inseparator= 0;		// 0 = hex, 1=separator


	// COLETAR TOKENS
	var chrpos=-1;				// posicao do caracter na string ip6len
	var num= '';
	var chr = '';			// caracter lido byte a byte
	var nxt = '';			// proximo byte
	var a2 = '';			// dois proximos bytes (primeiro byte e' o atual)
	while(++chrpos <= ip6len){
		chr = v6.charAt(chrpos);
		if(chrpos+1 < ip6len)
			nxt = v6.charAt(chrpos+1);
		else
			nxt = '';

		a2 = chr+nxt;

		// combinacoes de separadores proibidos
		if(a2=='.:'||a2==':.'||a2=='..'){info.errno = 2;info.error='denied bytes '+a2+' found';return info;}

		// salto
		if(a2=='::'){
			if(num!=''){info.tokens[info.tcount++] = {0:num,1:1}; num='';bcount+=2;}
			
			// duplo separador, outro separador encontrado antes
			if(jumpc){info.errno = 3;info.error='double jump found';return info;}
			// o byte anterior era separador, nao poderia ter um pulo em seguida
			if(inseparator){info.errno = 4;info.error='jump with separator found';return info;}
			if(decfound){info.errno = 5;info.error='jump after decimal separator';return info;}
			info.tokens[info.tcount++] = {0:'::',1:4};
			chrpos++;
			inseparator = 1;
			sepcount+=4;
			jumpc++;
			continue;
		}
		
		// separador ipv6
		if(chr==':'){
			if(num!=''){info.tokens[info.tcount++] = {0:num,1:1}; num='';bcount+=2;}

			if(inseparator){info.errno = 6;info.error='separator after separator found';return info;}
			if(!chrpos){info.errno = 7;info.error='start with separator';return info;}
			if(decfound){info.errno = 8;info.error='v6 separator after decimal separator';return info;}
			info.tokens[info.tcount++] = {0:':',1:2};
			inseparator = 1;
			sepcount+=2;
			continue;
		}

		// separador
		if(chr=='.'){
			if(num!=''){info.tokens[info.tcount++] = {0:num,1:1}; num='';bcount+=1;}

			if(!chrpos){info.errno = 9;info.error='start with dot';return info;}
			if(!decfound) dectoken=info.tcount-1;
			decfound++;

			info.tokens[info.tcount++] = {0:'.',1:3};
			inseparator = 1;
			sepcount++;
			continue;
		}
		inseparator = 0; // fora do separador

		// pos leitura
		if(chr==''){
			if(num!=''){
				info.tokens[info.tcount++] = {0:num,1:1};
				num='';
				if(decfound)
					bcount++;
				else
					bcount+=2;
				//-
			}
		}else{
			// numero, coletar byte
			num+=chr;
		}
	}
	// nao pode terminar em separador
	if(info.tcount && info.tokens[info.tcount-1][1]==2){info.errno = 11;info.error='over 16 bytes (128 bits max)';return info;}

	// numero de bytes lidos supera o limite de 128bits/16bytes/8hexas
	if(bcount>16){info.errno = 12;info.error='over 16 bytes (128 bits max)';return info;}
	// nao foram encontrados saltos, mas o numero de bytes coletados e' inferior ao esperado (16 bytes)
	if(!jumpc && bcount < 16){info.errno = 13;info.error='less than 16 bytes';return info;}
	// todas as casas foram lidas, mesmo assim o salto foi utilizado
	if(jumpc && bcount==16){info.errno = 14;info.error='found over 14 bytes with jump';return info;}

	// ipv4 especificado mas violado o numero de bytes
	if(decfound){		
		// analisar bytes decimais
		var c = 0;
		var i;
		for(i = dectoken; i < info.tcount; i++){
			var t = info.tokens[i];
			var n = t[0];
			if(t[1]!==1) continue; // nao e' numero, pular
			// Problemas:
			// 1 - notacao hexadecimal
			if(ipv6.eregi('[^0-9]', n)){ info.errno=15;info.error='only [0-9] allowed ('+n+')';return info;}
			// 2 - numero decimal estrapolou 1 byte
			var d = ipv6.toint(n);
			if(d > 255){ info.errno=16;info.error='exceeded 1 byte (dec='+d+' hex='+n+')';return info;}
			
			// byte correto, alterar tipo de token
			info.tokens[i][1] = 0;
			info.tokens[i][0] = d;
			decsum+=d;
			c++;
		}
		if(decfound != 3 || c!=4){info.errno = 17;info.error='ipv4 insuficient bytes';return info;}

		// ipv4 zerado nao e' permitido
		if(!decsum){
			info.errno = 18;
			info.error='ipv4 wrong bytes';
			return info;
		}
	}

	// reescrever tokens alocando 2 casas para cada byte hexadecimal
	var ts = (info.tokens);
	var newtokens = {};
	var newbytes = {};
	var cbytes = 0;
	var ctokens = 0;
	jumpc = 0; // resetar jumpc para contar bytes antes e apos salto
	for(var k in ts){
		var token = ts[k];
		var tval = token[0];
		var ttype = token[1];
		var h = '';

		// se o token for maior de 4 bytes, invalidar
		if(tval.length > 4){
			info.errno = 17;
			info.error='ipv6 overflow seq';
			return info;
		}

		switch(ttype){

			// byte decimal
			case 0:
				// decimal - 1 byte
				// byte 1 - deve ser zero
				newbytes[cbytes++] = '00';
				newtokens[ctokens++] = {1: 0, 1:'00', 2: 0 };

				// byte 2 - deve ser decimal convertido para hexadecimal
				h = ipv6.substr('00'+ipv6.dec2hex(token[0]),-2);
				newbytes[cbytes++] = h;
				newtokens[ctokens++] = {1: 0, 1: h, 2: tval};
				if(jumpc) jumpnumspos++; else jumpnumspre++;

				break;

			// sequencia hexadecimal que representa 2 bytes
			case 1:
				// numero em hexa, dividir em 2 casas
				var hex=ipv6.substr('0000'+ipv6.strtolower(tval), -4);
				var a = ipv6.substr(hex,-4,2);
				var b = ipv6.substr(hex,-2);

				// 2 bytes separados na lista de bytes
				newbytes[cbytes++]= a;
				newbytes[cbytes++]= b;
				
				// 1 slot no tokem
				newtokens[ctokens++]= {0: 1, 1: a, 2: ipv6.hex2dec(a) };
				newtokens[ctokens++]= {0: 1, 1: b, 2: ipv6.hex2dec(b) };
				if(jumpc) jumpnumspos+=2; else jumpnumspre+=2;

				break;

			// separador ponto
			case 2:
				newtokens[ctokens++]= {0: 2, 1: '.', 2: 0 };
				break;

			// separador v6
			case 3:
				newtokens[ctokens++]= {0: 3, 1: ':', 2: 0 };
				break;
			
			// salto v6
			case 4:
				newtokens[ctokens++]= {0: 4, 1: '::', 2: 0 };
				newbytes[cbytes++] = '!';
				jumpc=cbytes;
				break;
	

		}
	}


	// implementar array de bytes
	for(var x=0;x<16;x++){ info.bytes[x]='00';}

	// completar bytes com zeros quando houver ocorrencia de salto
	if(jumpc){
		if(jumpc==1){
			// no inicio

			// numero foram lidos apos salto inicial, preencher tudo com zero em nova lista, move-los para o final dessa lista
			if(jumpnumspos){
				var x=15;
				var y=(jumpnumspos);
				while(y&&x) info.bytes[x--] = newbytes[y--];
			}
			// else { salto encontrado no inicio, mas nenhum byte depois dele! }
		}else{
			// no meio
			if(jumpnumspos && jumpnumspre){
				// copiar primeiros bytes
				for(var x = 0; x<jumpnumspre;x++)info.bytes[x] = newbytes[x];
				// copiar ultimos bytes de tras pra frente
				// ultima posicao do array: cbytes - 1
				// numero de casas a serem lidas: jumpnumspos
				var _left = jumpnumspos; var _lastslot = cbytes - 1; var _lastbyteslot = 15;
				while(_left-- > 0) info.bytes[_lastbyteslot--] = newbytes[_lastslot--];				
			}
			// no fim, ex.: jumpnumspre=10 jumpnumspos=0
			if(!jumpnumspos && jumpnumspre) for(var x = 0; x < jumpnumspre; x++) info.bytes[x] = newbytes[x];
		}

	// todos os bytes foram lidos
	}else info.bytes = newbytes;

	// analise critica de leitura de tokens
	info.valid = 1;
	// formatar
	//info.format = ipv6.format(info.bytes);
	return info;

}


















