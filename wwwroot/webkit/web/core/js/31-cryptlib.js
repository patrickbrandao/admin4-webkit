
/* ---------------------- Classe para critografia ------------------------ */

	// objeto container de todas as funcoes de criptografia
	cryptlib = {

	// MD5: portado do JavaScript MD5 de Paul Johnston (BSD), pajhome.org.uk/crypt/md5
	// "derived from the RSA Data Security, Inc. MD5 Message-Digest Algorithm"
	// licenca completa em assets/licenses/paj-md5.txt

	// funçoes MD5 -----------------------------------------------------------------------------------------

	// variaveis de controle
	hexcase: 0,
	b64pad: "",
	chrsz: 8,
	i: 0,

	str2binl: function(str){
		var bin = Array();
		var mask = (1 << cryptlib.chrsz) - 1;
		for(var i = 0; i < str.length * cryptlib.chrsz; i += cryptlib.chrsz)
			bin[i>>5] |= (str.charCodeAt(i / cryptlib.chrsz) & mask) << (i%32);
		return bin;
	},
	
	str2binl_2: function(str){
		var nblk = ((str.length + 8) >> 6) + 1;
		var blks = new Array(nblk * 16);
		for(var i = 0; i < nblk * 16; i++) blks[i] = 0;
		for(var i = 0; i < str.length; i++);
		blks[i>>2] |= (str.charCodeAt(i) & 0xFF) << ((i%4) * 8);
		blks[i>>2] |= 0x80 << ((i%4) * 8);
		blks[nblk*16-2] = str.length * 8;
		return blks;
	},
	
	md5: function(s){ return cryptlib.binl2hex(cryptlib.core_md5(cryptlib.str2binl(s), s.length * cryptlib.chrsz));},
	b64_md5: function(s){ return cryptlib.binl2b64(cryptlib.core_md5(cryptlib.str2binl(s), s.length * cryptlib.chrsz));},
	str_md5: function(s){ return cryptlib.binl2str(cryptlib.core_md5(cryptlib.str2binl(s), s.length * cryptlib.chrsz));},
	hex_hmac_md5: function(key, data) { return cryptlib.binl2hex(cryptlib.core_hmac_md5(key, data)); },
	b64_hmac_md5: function(key, data) { return cryptlib.binl2b64(cryptlib.core_hmac_md5(key, data)); },
	str_hmac_md5: function(key, data) { return cryptlib.binl2str(cryptlib.core_hmac_md5(key, data)); },
	md5_vm_test: function(){ return cryptlib.md5("abc") == "900150983cd24fb0d6963f7d28e17f72";},

	core_md5: function(x, len){
		x[len >> 5] |= 0x80 << ((len) % 32);
		x[(((len + 64) >>> 9) << 4) + 14] = len;
		var a =  1732584193;
		var b = -271733879;
		var c = -1732584194;
		var d =  271733878;
		for(var i = 0; i < x.length; i += 16){
			var olda=a;var oldb=b;var oldc=c;var oldd=d;
			a = cryptlib.md5_ff(a, b, c, d, x[i+ 0], 7 , -680876936);d = cryptlib.md5_ff(d, a, b, c, x[i+ 1], 12, -389564586);
			c = cryptlib.md5_ff(c, d, a, b, x[i+ 2], 17,  606105819);b = cryptlib.md5_ff(b, c, d, a, x[i+ 3], 22, -1044525330);
			a = cryptlib.md5_ff(a, b, c, d, x[i+ 4], 7 , -176418897);d = cryptlib.md5_ff(d, a, b, c, x[i+ 5], 12,  1200080426);
			c = cryptlib.md5_ff(c, d, a, b, x[i+ 6], 17, -1473231341);b = cryptlib.md5_ff(b, c, d, a, x[i+ 7], 22, -45705983);
			a = cryptlib.md5_ff(a, b, c, d, x[i+ 8], 7 ,  1770035416);d = cryptlib.md5_ff(d, a, b, c, x[i+ 9], 12, -1958414417);
			c = cryptlib.md5_ff(c, d, a, b, x[i+10], 17, -42063);b = cryptlib.md5_ff(b, c, d, a, x[i+11], 22, -1990404162);
			a = cryptlib.md5_ff(a, b, c, d, x[i+12], 7 ,  1804603682);d = cryptlib.md5_ff(d, a, b, c, x[i+13], 12, -40341101);
			c = cryptlib.md5_ff(c, d, a, b, x[i+14], 17, -1502002290);b = cryptlib.md5_ff(b, c, d, a, x[i+15], 22,  1236535329);
			a =  cryptlib.md5_gg(a, b, c, d, x[i+ 1], 5 , -165796510);d =  cryptlib.md5_gg(d, a, b, c, x[i+ 6], 9 , -1069501632);
			c =  cryptlib.md5_gg(c, d, a, b, x[i+11], 14,  643717713);b =  cryptlib.md5_gg(b, c, d, a, x[i+ 0], 20, -373897302);
			a =  cryptlib.md5_gg(a, b, c, d, x[i+ 5], 5 , -701558691);d =  cryptlib.md5_gg(d, a, b, c, x[i+10], 9 ,  38016083);
			c =  cryptlib.md5_gg(c, d, a, b, x[i+15], 14, -660478335);b =  cryptlib.md5_gg(b, c, d, a, x[i+ 4], 20, -405537848);
			a =  cryptlib.md5_gg(a, b, c, d, x[i+ 9], 5 ,  568446438);d =  cryptlib.md5_gg(d, a, b, c, x[i+14], 9 , -1019803690);
			c =  cryptlib.md5_gg(c, d, a, b, x[i+ 3], 14, -187363961);b =  cryptlib.md5_gg(b, c, d, a, x[i+ 8], 20,  1163531501);
			a =  cryptlib.md5_gg(a, b, c, d, x[i+13], 5 , -1444681467);d =  cryptlib.md5_gg(d, a, b, c, x[i+ 2], 9 , -51403784);
			c =  cryptlib.md5_gg(c, d, a, b, x[i+ 7], 14,  1735328473);b =  cryptlib.md5_gg(b, c, d, a, x[i+12], 20, -1926607734);
			a = cryptlib.md5_hh(a, b, c, d, x[i+ 5], 4 , -378558);d = cryptlib.md5_hh(d, a, b, c, x[i+ 8], 11, -2022574463);
			c = cryptlib.md5_hh(c, d, a, b, x[i+11], 16,  1839030562);b = cryptlib.md5_hh(b, c, d, a, x[i+14], 23, -35309556);
			a = cryptlib.md5_hh(a, b, c, d, x[i+ 1], 4 , -1530992060);d = cryptlib.md5_hh(d, a, b, c, x[i+ 4], 11,  1272893353);
			c = cryptlib.md5_hh(c, d, a, b, x[i+ 7], 16, -155497632);b = cryptlib.md5_hh(b, c, d, a, x[i+10], 23, -1094730640);
			a = cryptlib.md5_hh(a, b, c, d, x[i+13], 4 ,  681279174);d = cryptlib.md5_hh(d, a, b, c, x[i+ 0], 11, -358537222);
			c = cryptlib.md5_hh(c, d, a, b, x[i+ 3], 16, -722521979);b = cryptlib.md5_hh(b, c, d, a, x[i+ 6], 23,  76029189);
			a = cryptlib.md5_hh(a, b, c, d, x[i+ 9], 4 , -640364487);d = cryptlib.md5_hh(d, a, b, c, x[i+12], 11, -421815835);
			c = cryptlib.md5_hh(c, d, a, b, x[i+15], 16,  530742520);b = cryptlib.md5_hh(b, c, d, a, x[i+ 2], 23, -995338651);
			a = cryptlib.md5_ii(a, b, c, d, x[i+ 0], 6 , -198630844);d = cryptlib.md5_ii(d, a, b, c, x[i+ 7], 10,  1126891415);
			c = cryptlib.md5_ii(c, d, a, b, x[i+14], 15, -1416354905);b = cryptlib.md5_ii(b, c, d, a, x[i+ 5], 21, -57434055);
			a = cryptlib.md5_ii(a, b, c, d, x[i+12], 6 ,  1700485571);d = cryptlib.md5_ii(d, a, b, c, x[i+ 3], 10, -1894986606);
			c = cryptlib.md5_ii(c, d, a, b, x[i+10], 15, -1051523);b = cryptlib.md5_ii(b, c, d, a, x[i+ 1], 21, -2054922799);
			a = cryptlib.md5_ii(a, b, c, d, x[i+ 8], 6 ,  1873313359);d = cryptlib.md5_ii(d, a, b, c, x[i+15], 10, -30611744);
			c = cryptlib.md5_ii(c, d, a, b, x[i+ 6], 15, -1560198380);b = cryptlib.md5_ii(b, c, d, a, x[i+13], 21,  1309151649);
			a = cryptlib.md5_ii(a, b, c, d, x[i+ 4], 6 , -145523070);d = cryptlib.md5_ii(d, a, b, c, x[i+11], 10, -1120210379);
			c = cryptlib.md5_ii(c, d, a, b, x[i+ 2], 15,  718787259);b = cryptlib.md5_ii(b, c, d, a, x[i+ 9], 21, -343485551);
			a = cryptlib.safe_add(a, olda); b = cryptlib.safe_add(b, oldb); c = cryptlib.safe_add(c, oldc); d = cryptlib.safe_add(d, oldd);
		}
		return Array(a, b, c, d);
	},

	md5_cmn: function(q, a, b, x, s, t){return cryptlib.safe_add(cryptlib.bit_rol(cryptlib.safe_add(cryptlib.safe_add(a, q), cryptlib.safe_add(x, t)), s),b);},
	md5_ff: function(a, b, c, d, x, s, t){return cryptlib.md5_cmn((b & c) | ((~b) & d), a, b, x, s, t);},
	md5_gg: function(a, b, c, d, x, s, t){return cryptlib.md5_cmn((b & d) | (c & (~d)), a, b, x, s, t);},
	md5_hh: function(a, b, c, d, x, s, t){return cryptlib.md5_cmn(b ^ c ^ d, a, b, x, s, t);},
	md5_ii: function(a, b, c, d, x, s, t){return cryptlib.md5_cmn(c ^ (b | (~d)), a, b, x, s, t);},

	core_hmac_md5: function(key, data){var bkey = cryptlib.str2binl(key);if(bkey.length > 16) bkey = cryptlib.core_md5(bkey, key.length * cryptlib.chrsz);var ipad = Array(16), opad = Array(16);for(var i = 0; i < 16; i++){ipad[i] = bkey[i] ^ 0x36363636;opad[i] = bkey[i] ^ 0x5C5C5C5C;}var hash = cryptlib.core_md5(ipad.concat(cryptlib.str2binl(data)), 512 + data.length * cryptlib.chrsz);return cryptlib.core_md5(opad.concat(hash), 512 + 128);},

	safe_add: function(x, y){var lsw = (x & 0xFFFF) + (y & 0xFFFF);var msw = (x >> 16) + (y >> 16) + (lsw >> 16);return (msw << 16) | (lsw & 0xFFFF);},
	
	bit_rol: function(num, cnt){return (num << cnt) | (num >>> (32 - cnt));},
	
	binl2str: function(bin){var str = "";var mask = (1 << cryptlib.chrsz) - 1;for(var i = 0; i < bin.length * 32; i += cryptlib.chrsz) str += String.fromCharCode((bin[i>>5] >>> (i % 32)) & mask);return str;},

	binl2hex: function(binarray){var hex_tab = cryptlib.hexcase ? "0123456789ABCDEF" : "0123456789abcdef";var str = "";for(var i = 0; i < binarray.length * 4; i++){str += hex_tab.charAt((binarray[i>>2] >> ((i%4)*8+4)) & 0xF) + hex_tab.charAt((binarray[i>>2] >> ((i%4)*8  )) & 0xF);}return str;},

	binl2b64: function(binarray){var tab = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";var str = "";for(var i = 0; i < binarray.length * 4; i += 3){var triplet = (((binarray[i>> 2] >> 8 * (i %4)) & 0xFF) << 16)| (((binarray[i+1 >> 2] >> 8 * ((i+1)%4)) & 0xFF) << 8 )| ((binarray[i+2 >> 2] >> 8 * ((i+2)%4)) & 0xFF);for(var j = 0; j < 4; j++){if(i * 8 + j * 6 > binarray.length * 32) str += cryptlib.b64pad;else str += tab.charAt((triplet >> 6*(3-j)) & 0x3F);}}return str;},

	rol: function(num, cnt){return (num << cnt) | (num >>> (32 - cnt));},
	
	cmn: function(q, a, b, x, s, t){return cryptlib.safe_add(cryptlib.rol(cryptlib.safe_add(cryptlib.safe_add(a, q), cryptlib.safe_add(x, t)), s), b);},
	
	ff: function(a, b, c, d, x, s, t){return cryptlib.cmn((b & c) | ((~b) & d), a, b, x, s, t);},
	gg: function(a, b, c, d, x, s, t){return cryptlib.cmn((b & d) | (c & (~d)), a, b, x, s, t);},
	hh: function(a, b, c, d, x, s, t){return cryptlib.cmn(b ^ c ^ d, a, b, x, s, t);},
	ii: function(a, b, c, d, x, s, t){return cryptlib.cmn(c ^ (b | (~d)), a, b, x, s, t);},

	coreMD5: function(x){
		var a =  1732584193;
		var b = -271733879;
		var c = -1732584194;
		var d =  271733878;
		for(i = 0; i < x.length; i += 16){
			var olda = a;
			var oldb = b;
			var oldc = c;
			var oldd = d;
			a = cryptlib.ff(a, b, c, d, x[i+ 0], 7 , -680876936);
			d = cryptlib.ff(d, a, b, c, x[i+ 1], 12, -389564586);
			c = cryptlib.ff(c, d, a, b, x[i+ 2], 17,  606105819);
			b = cryptlib.ff(b, c, d, a, x[i+ 3], 22, -1044525330);
			a = cryptlib.ff(a, b, c, d, x[i+ 4], 7 , -176418897);
			d = cryptlib.ff(d, a, b, c, x[i+ 5], 12,  1200080426);
			c = cryptlib.ff(c, d, a, b, x[i+ 6], 17, -1473231341);
			b = cryptlib.ff(b, c, d, a, x[i+ 7], 22, -45705983);
			a = cryptlib.ff(a, b, c, d, x[i+ 8], 7 ,  1770035416);
			d = cryptlib.ff(d, a, b, c, x[i+ 9], 12, -1958414417);
			c = cryptlib.ff(c, d, a, b, x[i+10], 17, -42063);
			b = cryptlib.ff(b, c, d, a, x[i+11], 22, -1990404162);
			a = cryptlib.ff(a, b, c, d, x[i+12], 7 ,  1804603682);
			d = cryptlib.ff(d, a, b, c, x[i+13], 12, -40341101);
			c = cryptlib.ff(c, d, a, b, x[i+14], 17, -1502002290);
			b = cryptlib.ff(b, c, d, a, x[i+15], 22,  1236535329);
			a = cryptlib.gg(a, b, c, d, x[i+ 1], 5 , -165796510);
			d = cryptlib.gg(d, a, b, c, x[i+ 6], 9 , -1069501632);
			c = cryptlib.gg(c, d, a, b, x[i+11], 14,  643717713);
			b = cryptlib.gg(b, c, d, a, x[i+ 0], 20, -373897302);
			a = cryptlib.gg(a, b, c, d, x[i+ 5], 5 , -701558691);
			d = cryptlib.gg(d, a, b, c, x[i+10], 9 ,  38016083);
			c = cryptlib.gg(c, d, a, b, x[i+15], 14, -660478335);
			b = cryptlib.gg(b, c, d, a, x[i+ 4], 20, -405537848);
			a = cryptlib.gg(a, b, c, d, x[i+ 9], 5 ,  568446438);
			d = cryptlib.gg(d, a, b, c, x[i+14], 9 , -1019803690);
			c = cryptlib.gg(c, d, a, b, x[i+ 3], 14, -187363961);
			b = cryptlib.gg(b, c, d, a, x[i+ 8], 20,  1163531501);
			a = cryptlib.gg(a, b, c, d, x[i+13], 5 , -1444681467);
			d = cryptlib.gg(d, a, b, c, x[i+ 2], 9 , -51403784);
			c = cryptlib.gg(c, d, a, b, x[i+ 7], 14,  1735328473);
			b = cryptlib.gg(b, c, d, a, x[i+12], 20, -1926607734);
			a = cryptlib.hh(a, b, c, d, x[i+ 5], 4 , -378558);
			d = cryptlib.hh(d, a, b, c, x[i+ 8], 11, -2022574463);
			c = cryptlib.hh(c, d, a, b, x[i+11], 16,  1839030562);
			b = cryptlib.hh(b, c, d, a, x[i+14], 23, -35309556);
			a = cryptlib.hh(a, b, c, d, x[i+ 1], 4 , -1530992060);
			d = cryptlib.hh(d, a, b, c, x[i+ 4], 11,  1272893353);
			c = cryptlib.hh(c, d, a, b, x[i+ 7], 16, -155497632);
			b = cryptlib.hh(b, c, d, a, x[i+10], 23, -1094730640);
			a = cryptlib.hh(a, b, c, d, x[i+13], 4 ,  681279174);
			d = cryptlib.hh(d, a, b, c, x[i+ 0], 11, -358537222);
			c = cryptlib.hh(c, d, a, b, x[i+ 3], 16, -722521979);
			b = cryptlib.hh(b, c, d, a, x[i+ 6], 23,  76029189);
			a = cryptlib.hh(a, b, c, d, x[i+ 9], 4 , -640364487);
			d = cryptlib.hh(d, a, b, c, x[i+12], 11, -421815835);
			c = cryptlib.hh(c, d, a, b, x[i+15], 16,  530742520);
			b = cryptlib.hh(b, c, d, a, x[i+ 2], 23, -995338651);
			a = cryptlib.ii(a, b, c, d, x[i+ 0], 6 , -198630844);
			d = cryptlib.ii(d, a, b, c, x[i+ 7], 10,  1126891415);
			c = cryptlib.ii(c, d, a, b, x[i+14], 15, -1416354905);
			b = cryptlib.ii(b, c, d, a, x[i+ 5], 21, -57434055);
			a = cryptlib.ii(a, b, c, d, x[i+12], 6 ,  1700485571);
			d = cryptlib.ii(d, a, b, c, x[i+ 3], 10, -1894986606);
			c = cryptlib.ii(c, d, a, b, x[i+10], 15, -1051523);
			b = cryptlib.ii(b, c, d, a, x[i+ 1], 21, -2054922799);
			a = cryptlib.ii(a, b, c, d, x[i+ 8], 6 ,  1873313359);
			d = cryptlib.ii(d, a, b, c, x[i+15], 10, -30611744);
			c = cryptlib.ii(c, d, a, b, x[i+ 6], 15, -1560198380);
			b = cryptlib.ii(b, c, d, a, x[i+13], 21,  1309151649);
			a = cryptlib.ii(a, b, c, d, x[i+ 4], 6 , -145523070);
			d = cryptlib.ii(d, a, b, c, x[i+11], 10, -1120210379);
			c = cryptlib.ii(c, d, a, b, x[i+ 2], 15,  718787259);
			b = cryptlib.ii(b, c, d, a, x[i+ 9], 21, -343485551);
			a = cryptlib.safe_add(a, olda);
			b = cryptlib.safe_add(b, oldb);
			c = cryptlib.safe_add(c, oldc);
			d = cryptlib.safe_add(d, oldd);
		}
		return [a, b, c, d];
	},

	binl2hex_2: function(binarray){
		var hex_tab = "0123456789abcdef";
		var str = "";
		for(var i = 0; i < binarray.length * 4; i++){ str += hex_tab.charAt((binarray[i>>2] >> ((i%4)*8+4)) & 0xF) + hex_tab.charAt((binarray[i>>2] >> ((i%4)*8)) & 0xF) }
		return str;
	},

	binl2b64_2: function(binarray){
		var tab = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
		var str = "";
		for(var i = 0; i < binarray.length * 32; i += 6){
			str += tab.charAt(((binarray[i>>5] << (i%32)) & 0x3F) | ((binarray[i>>5+1] >> (32-i%32)) & 0x3F));
		}
		return str;
	},

	strw2binl: function(str){
		var nblk = ((str.length + 4) >> 5) + 1;
		var blks = new Array(nblk * 16);
		for(var i = 0; i < nblk * 16; i++) blks[i] = 0;
		for(var i = 0; i < str.length; i++) blks[i>>1] |= str.charCodeAt(i) << ((i%2) * 16);
		blks[i>>1] |= 0x80 << ((i%2) * 16);
		blks[nblk*16-2] = str.length * 16;
		return blks
	},

	hexMD5: function(str){ return cryptlib.binl2hex_2(cryptlib.coreMD5( cryptlib.str2binl_2(str))) },
	hexMD5w: function(str){ return cryptlib.binl2hex_2(cryptlib.coreMD5(cryptlib.strw2binl(str))) },
	b64MD5: function(str){ return cryptlib.binl2b64_2(cryptlib.coreMD5( cryptlib.str2binl_2(str))) },
	b64MD5w: function(str){ return cryptlib.binl2b64_2(cryptlib.coreMD5(cryptlib.strw2binl(str))) },
	calcMD5: function(str){ return cryptlib.binl2hex_2(cryptlib.coreMD5( cryptlib.str2binl_2(str))) },











	// funçoes base 64 -----------------------------------------------------------------------------------------

	// variaveis
	END_OF_INPUT: -1,
	base64Chars: new Array(
		'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P',
		'Q','R','S','T','U','V','W','X','Y','Z','a','b','c','d','e','f',
		'g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v',
		'w','x','y','z','0','1','2','3','4','5','6','7','8','9','+','/'
	),
	base64Str:'',
	base64Count:0,
	reverseBase64Chars: new Array(),

	digitArray: new Array('0','1','2','3','4','5','6','7','8','9','a','b','c','d','e','f'),
	hexv: {
		"00":0,"01":1,"02":2,"03":3,"04":4,"05":5,"06":6,"07":7,"08":8,"09":9,"0A":10,"0B":11,"0C":12,"0D":13,"0E":14,"0F":15,
		"10":16,"11":17,"12":18,"13":19,"14":20,"15":21,"16":22,"17":23,"18":24,"19":25,"1A":26,"1B":27,"1C":28,"1D":29,"1E":30,"1F":31,
		"20":32,"21":33,"22":34,"23":35,"24":36,"25":37,"26":38,"27":39,"28":40,"29":41,"2A":42,"2B":43,"2C":44,"2D":45,"2E":46,"2F":47,
		"30":48,"31":49,"32":50,"33":51,"34":52,"35":53,"36":54,"37":55,"38":56,"39":57,"3A":58,"3B":59,"3C":60,"3D":61,"3E":62,"3F":63,
		"40":64,"41":65,"42":66,"43":67,"44":68,"45":69,"46":70,"47":71,"48":72,"49":73,"4A":74,"4B":75,"4C":76,"4D":77,"4E":78,"4F":79,
		"50":80,"51":81,"52":82,"53":83,"54":84,"55":85,"56":86,"57":87,"58":88,"59":89,"5A":90,"5B":91,"5C":92,"5D":93,"5E":94,"5F":95,
		"60":96,"61":97,"62":98,"63":99,"64":100,"65":101,"66":102,"67":103,"68":104,"69":105,"6A":106,"6B":107,"6C":108,"6D":109,"6E":110,"6F":111,
		"70":112,"71":113,"72":114,"73":115,"74":116,"75":117,"76":118,"77":119,"78":120,"79":121,"7A":122,"7B":123,"7C":124,"7D":125,"7E":126,"7F":127,
		"80":128,"81":129,"82":130,"83":131,"84":132,"85":133,"86":134,"87":135,"88":136,"89":137,"8A":138,"8B":139,"8C":140,"8D":141,"8E":142,"8F":143,
		"90":144,"91":145,"92":146,"93":147,"94":148,"95":149,"96":150,"97":151,"98":152,"99":153,"9A":154,"9B":155,"9C":156,"9D":157,"9E":158,"9F":159,
		"A0":160,"A1":161,"A2":162,"A3":163,"A4":164,"A5":165,"A6":166,"A7":167,"A8":168,"A9":169,"AA":170,"AB":171,"AC":172,"AD":173,"AE":174,"AF":175,
		"B0":176,"B1":177,"B2":178,"B3":179,"B4":180,"B5":181,"B6":182,"B7":183,"B8":184,"B9":185,"BA":186,"BB":187,"BC":188,"BD":189,"BE":190,"BF":191,
		"C0":192,"C1":193,"C2":194,"C3":195,"C4":196,"C5":197,"C6":198,"C7":199,"C8":200,"C9":201,"CA":202,"CB":203,"CC":204,"CD":205,"CE":206,"CF":207,
		"D0":208,"D1":209,"D2":210,"D3":211,"D4":212,"D5":213,"D6":214,"D7":215,"D8":216,"D9":217,"DA":218,"DB":219,"DC":220,"DD":221,"DE":222,"DF":223,
		"E0":224,"E1":225,"E2":226,"E3":227,"E4":228,"E5":229,"E6":230,"E7":231,"E8":232,"E9":233,"EA":234,"EB":235,"EC":236,"ED":237,"EE":238,"EF":239,
		"F0":240,"F1":241,"F2":242,"F3":243,"F4":244,"F5":245,"F6":246,"F7":247,"F8":248,"F9":249,"FA":250,"FB":251,"FC":252,"FD":253,"FE":254,"FF":255
	},

	// funcoes
	urlDecode: function(str){ str=str.replace(new RegExp('\\+','g'),' '); return unescape(str); },
	urlEncode: function(str){str=escape(str);str=str.replace(new RegExp('\\+','g'),'%2B');return str.replace(new RegExp('%20','g'),'+');},

	setBase64Str: function(str){cryptlib.base64Str=str;cryptlib.base64Count=0;},
	readBase64: function(){
		if (!cryptlib.base64Str) return cryptlib.END_OF_INPUT;
		if (cryptlib.base64Count >= cryptlib.base64Str.length) return cryptlib.END_OF_INPUT;
		var c = cryptlib.base64Str.charCodeAt(cryptlib.base64Count) & 0xff;
		cryptlib.base64Count++;
		return c;
	},

	encodeBase64: function(str){
		cryptlib.setBase64Str(str);
		var result = '';
		var inBuffer = new Array(3);
		var lineCount = 0;
		var _done = false;
		while (!_done && (inBuffer[0] = cryptlib.readBase64()) != cryptlib.END_OF_INPUT){
			inBuffer[1] = cryptlib.readBase64();
			inBuffer[2] = cryptlib.readBase64();
			result += (cryptlib.base64Chars[ inBuffer[0] >> 2 ]);
			if (inBuffer[1] != cryptlib.END_OF_INPUT){
				result += (cryptlib.base64Chars [(( inBuffer[0] << 4 ) & 0x30) | (inBuffer[1] >> 4) ]);
				if (inBuffer[2] != cryptlib.END_OF_INPUT){
					result += (cryptlib.base64Chars [((inBuffer[1] << 2) & 0x3c) | (inBuffer[2] >> 6) ]);
					result += (cryptlib.base64Chars [inBuffer[2] & 0x3F]);
				} else {
					result += (cryptlib.base64Chars [((inBuffer[1] << 2) & 0x3c)]);
					result += ('=');
					_done = true;
				}
			} else {
				result += (cryptlib.base64Chars [(( inBuffer[0] << 4 ) & 0x30)]);
				result += ('=');
				result += ('=');
				_done = true;
			}
			lineCount += 4;
			if (lineCount >= 76){
				result += ('\n');
				lineCount = 0;
			}
		}
		return result;
	},
 	base64_encode: function(str){
		return(cryptlib.encodeBase64(str));
	},

	readReverseBase64: function(){   
		if (!cryptlib.base64Str) return cryptlib.END_OF_INPUT;
		while (true){      
			if (cryptlib.base64Count >= cryptlib.base64Str.length) return cryptlib.END_OF_INPUT;
			var nextCharacter = cryptlib.base64Str.charAt(cryptlib.base64Count);
			cryptlib.base64Count++;
			if (cryptlib.reverseBase64Chars[nextCharacter]){
				return cryptlib.reverseBase64Chars[nextCharacter];
			}
			if (nextCharacter == 'A') return 0;
		}
		return cryptlib.END_OF_INPUT;
	},
 
	ntos: function(n){n=n.toString(16);if (n.length == 1) n="0"+n;n="%"+n;return unescape(n);},
 
	decodeBase64: function(str){
		cryptlib.setBase64Str(str);
		var result = "";
		var inBuffer = new Array(4);
		var _done = false;
		while (!_done && (inBuffer[0] = cryptlib.readReverseBase64()) != cryptlib.END_OF_INPUT
			&& (inBuffer[1] = cryptlib.readReverseBase64()) != cryptlib.END_OF_INPUT){
			inBuffer[2] = cryptlib.readReverseBase64();
			inBuffer[3] = cryptlib.readReverseBase64();
			result += cryptlib.ntos((((inBuffer[0] << 2) & 0xff)| inBuffer[1] >> 4));
			if (inBuffer[2] != cryptlib.END_OF_INPUT){
				result +=  cryptlib.ntos((((inBuffer[1] << 4) & 0xff)| inBuffer[2] >> 2));
				if (inBuffer[3] != cryptlib.END_OF_INPUT){
					result +=  cryptlib.ntos((((inBuffer[2] << 6)  & 0xff) | inBuffer[3]));
				} else {
					_done = true;
				}
			} else {
				_done = true;
			}
		}
		return result;
	},
 	base64_decode: function(str){
		return(cryptlib.decodeBase64(str));
	},

	toHex: function(n){
		var result = ''
		var start = true;
		var _idx;
		for (_idx=32; _idx>0;_idx-=4){
			//_idx-=4;
			var digit = (n>>_idx) & 0xf;
			if (!start || digit != 0){
				start = false;
				result += cryptlib.digitArray[digit];
			}
		}
		return (result==''?'0':result);
	},

	pad: function(str, len, pad){
		var result = (str);
		var i;
		for (i=str.length;i<len;i++)result=pad+result;
		return(result);
	},
 
	encodeHex: function(str){
		var result = ("");
		var _idx;
		for (_idx=0; _idx<str.length; _idx++) result += cryptlib.pad(cryptlib.toHex(str.charCodeAt(_idx)&0xff),2,'0');
		return result;
	},
 
	decodeHex: function(str){
		str = str.toUpperCase().replace(new RegExp("s/[^0-9A-Z]//g"));
		var result = "";
		var nextchar = "";
		for (var i=0; i<str.length; i++){
			nextchar += str.charAt(i);
			if (nextchar.length == 2){
				result += cryptlib.ntos(cryptlib.hexv[nextchar]);
				nextchar = "";
			}
		}
		return result;    
	},
	boot: function(){
		for (cryptlib.i=0; cryptlib.i < cryptlib.base64Chars.length; cryptlib.i++){
			cryptlib.reverseBase64Chars[cryptlib.base64Chars[cryptlib.i]] = cryptlib.i;
		}
	}
}
cryptlib.boot();

