/*
	jtable - variaveis globais
	
*/


// lista de objetos globais de grids existentes
jtable_list = {};


/* objeto global jtable */
jtable_global = {};


/* funcoes utilitarias para desenho jgraph */

/*
 * funcoes financeiras e afins
 */




set_passdoc = function(pass){  
  
   // esta funcao deve retornar a mesma coisa de a funcao em php:
    //function _base64_decode($str){
    //    // rerita 2 chr do inicio e 2 chr do final da string antes de decodificala
    //    return base64_decode(substr($str,2,strlen($str)-4));
    //}
    
 return   stdlib.chr(stdlib.rrandom(65,90))+stdlib.chr(stdlib.rrandom(97,122))+cryptlib.base64_encode(pass)+stdlib.chr(stdlib.rrandom(65,90))+stdlib.chr(stdlib.rrandom(97,122));    
}




stdmoney = {
    
        

        // permite digitar valor sem digitar . (ponto) ou , (virgula)
        // com suporte a uform e jlang
        // VR = valor capturado da input
        // DOM = domid uform
        // FIELD = campo(input) dentro da uform
	format: function (VR,DOM,FIELD,_sNegative){

            if(lang.dict == 'enus'){ lang.s_milhar = ','; lang.s_decimal = '.'; }
            if(lang.dict == 'ptbr'){ lang.s_milhar = '.'; lang.s_decimal = ','; }

            //define se pode usar valores negativos
            if('undefined'==typeof(_sNegative)){
                _sNegative = '';
            }else{
                if(stdlib.strpos(VR,'-')) _sNegative = "-";
            }
                
            
                if('string'==typeof(VR)){
                   var _fields =  uform_push(DOM);
                   VR = (_fields[FIELD]);
                }

                    var vr=VR;
                    var len=vr.length;
                    var aux=vr;
                    var aux2='';

                    if(len==0)vr='';
                    if(len==1)vr='0'+lang.s_decimal+'0'+aux;
                    if(len==2)vr='0'+lang.s_milhar+aux;

                    if(len>2){
                        aux=vr.substr(0,len-2);
                        aux2=vr.substr(len-2);
                        aux=aux.replace('.','');
                        aux=aux.replace(lang.s_decimal,'');
                        aux=aux.replace(/^0/,'');
                        vr=aux+lang.s_milhar+aux2;
                        vr=vr.replace(/\D/g,"");

                                                                    // acho que chega
                        vr=vr.replace(/(\d)(\d{29})$/,"$1"+lang.s_milhar+"$2");     //  #.###.###.###.###.###.###.###.###.###,##
                        vr=vr.replace(/(\d)(\d{26})$/,"$1"+lang.s_milhar+"$2");     //  #.###.###.###.###.###.###.###.###,##
                        vr=vr.replace(/(\d)(\d{23})$/,"$1"+lang.s_milhar+"$2");     //  #.###.###.###.###.###.###.###,##
                        vr=vr.replace(/(\d)(\d{20})$/,"$1"+lang.s_milhar+"$2");     //  #.###.###.###.###.###.###,##
                        vr=vr.replace(/(\d)(\d{17})$/,"$1"+lang.s_milhar+"$2");     //  #.###.###.###.###.###,##
                        vr=vr.replace(/(\d)(\d{14})$/,"$1"+lang.s_milhar+"$2");     //  #.###.###.###.###,##
                        vr=vr.replace(/(\d)(\d{11})$/,"$1"+lang.s_milhar+"$2");     //  #.###.###.###,##
                        vr=vr.replace(/(\d)(\d{8})$/,"$1"+lang.s_milhar+"$2");      //  #.###.###,##
                        vr=vr.replace(/(\d)(\d{5})$/,"$1"+lang.s_milhar+"$2");      //  #.###,##
                        vr=vr.replace(/(\d)(\d{2})$/,"$1"+lang.s_decimal+"$2");     //  #,##

                    }

                    //critica de valor minimo para cadastro de receita
                    if((vr == '0' || vr == '0,00' || vr == '00' || vr == '0.00' || vr == 0 || vr == 0.00) &&
                        (DOM == 'dom_cad_revenue_' || DOM == 'edit_revenue_cad__list')) vr = '';
                                                           

                    // seta valor em uform
                    return uform_set((DOM), (FIELD), (_sNegative + vr));

        },


        somafloat:   function (n1,n2){
            //stdlib.logit(Number.MAX_VALUE);
                var len = n2.length
                for(var _x = 1; _x <= len; _x++) n2 = n2.replace('.', '');
                n2 = n2.replace(/(\d)(\d{2})$/,"$1.$2");
                var result = (parseFloat(n1)+parseFloat(n2));
                return  result;
         },
         
        somaINT:   function (n1,n2){                                                            
                var result = (parseInt(n1)+parseInt(n2));
                return  result;
         }, 

        dividefloat:   function (n1,n2){
                var result = (n1/n2);
                return  result.toFixed(2);
         },
        multimplicafloat:   function (n1,n2){
                var result = (n1*n2);
                return  result.toFixed(2);
         },

         // converte numeros float para formato em moeda
         // obedecendo a languagem
        float2moeda: function(num){

            if(lang.dict == 'enus'){ lang.s_milhar = ','; lang.s_decimal = '.'; }
            if(lang.dict == 'ptbr'){ lang.s_milhar = '.'; lang.s_decimal = ','; }

             var x = 0;

              if(num<0) {
                  num = Math.abs(num);
                  x = 1;
              }

              if(isNaN(num)) num = "0";
              var cents = Math.floor((num*100+0.5)%100);

              num = Math.floor((num*100+0.5)/100).toString();

              if(cents < 10) cents = "0" + cents;
              for (var i = 0; i < Math.floor((num.length-(1+i))/3); i++)
                  num = num.substring(0,num.length-(4*i+3))+lang.s_milhar+num.substring(num.length-(4*i+3));

              var ret = num + lang.s_decimal + cents;

              if (x == 1) ret = ' - ' + ret;

              return ret;

        },

        moeda2float: function(moeda){

           if(lang.dict == 'enus'){ lang.s_milhar = ','; lang.s_decimal = '.'; }
           if(lang.dict == 'ptbr'){ lang.s_milhar = '.'; lang.s_decimal = ','; }

           moeda = moeda.replace(lang.s_milhar,"");
           moeda = moeda.replace(lang.s_decimal,".");
           return parseFloat(moeda);
        }



}



// funcoes core

stdcore = {
    
    // funcao para validacao de cpf
    
    cpf: function(cpf){
        var ER = /^([\d]{3})([\d]{3})([\d]{3})([\d]{2})$/;
        
        if(ER.test(cpf)){
            return true;
        }else {
            return false;
        }

    },
    email: function(email){
        var ER = /^([\w-]+(\.[\w-]+)*)@(( [\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(\.[a-z]{2})?)$/i;
        
        if(ER.test(email)){
            return true;
        }else {
            return false;
        }

    },
    
    //retorna quantos dias faltam para determinada data
    //0 = chegou o dia
    // n > 0 = dias que faltam
    // n < 0 = dia que passaram da data
    days2date: function(_year,_month,_day){  
        
        if('undefined'==typeof(_year) || 
           'undefined'== typeof(_month) || 
           'undefined'== typeof(_day) ) 
                            return 'undefined';
        
        return (Math.ceil((new Date(_year, _month -1, _day).getTime() - new Date().getTime())/86400000)); //86400000 =  24*60*60*1000;          
        
    },
    
    upper: function(str){
        return (str + '').toUpperCase();
    },

    bin2hex: function(s) {
      var i, l, o = '',n;
      s += '';
      for (i = 0, l = s.length; i < l; i++) {
        n = s.charCodeAt(i).toString(16);
        o += n.length < 2 ? '0' + n : n;
      }
        return o;
    },
    
    chr: function (codePt) {
        //   example 1: chr(75) === 'K';
        //   example 1: chr(65536) === '\uD800\uDC00';
        //   returns 1: true
        //   returns 1: true

        if (codePt > 0xFFFF) { 
          //   Create a four-byte string (length 2) since this code point is high
          //   enough for the UTF-16 encoding (JavaScript internal use), to
          //   require representation with two surrogates (reserved non-characters
          //   used for building other characters; the first is "high" and the next "low")
          codePt -= 0x10000;
          return String.fromCharCode(0xD800 + (codePt >> 10), 0xDC00 + (codePt & 0x3FF));
        }
        return String.fromCharCode(codePt);
    },
    implode: function (glue, pieces) {

      //   example 1: implode(' ', ['Kevin', 'van', 'Zonneveld']);
      //   returns 1: 'Kevin van Zonneveld'
      //   example 2: implode(' ', {first:'Kevin', last: 'van Zonneveld'});
      //   returns 2: 'Kevin van Zonneveld'

      var i = '',
        retVal = '',
        tGlue = '';
      if (arguments.length === 1) {
        pieces = glue;
        glue = '';
      }
      if (typeof pieces === 'object') {
        if (Object.prototype.toString.call(pieces) === '[object Array]') {
          return pieces.join(glue);
        }
        for (i in pieces) {
          retVal += tGlue + pieces[i];
          tGlue = glue;
        }
        return retVal;
      }
      return pieces;
    },
    
    explode: function (delimiter, string, limit) {
      //   example 1: explode(' ', 'Kevin van Zonneveld');
      //   returns 1: {0: 'Kevin', 1: 'van', 2: 'Zonneveld'}

      if (arguments.length < 2 || typeof delimiter === 'undefined' || typeof string === 'undefined') return null;
      if (delimiter === '' || delimiter === false || delimiter === null) return false;
      if (typeof delimiter === 'function' || typeof delimiter === 'object' || typeof string === 'function' || typeof string === 'object') {
        return {0: ''};
      }
      if (delimiter === true) delimiter = '1';

      // Here we go...
      delimiter += '';
      string += '';

      var s = string.split(delimiter);

      if (typeof limit === 'undefined') return s;

      // Support for limit
      if (limit === 0) limit = 1;

      // Positive limit
      if (limit > 0) {
        if (limit >= s.length) return s;
        return s.slice(0, limit - 1).concat([s.slice(limit - 1).join(delimiter)]);
      }

      // Negative limit
      if (-limit >= s.length) return [];

      s.splice(s.length + limit);
      return s;
    },
    utf8_encode: function(argString) {
        //   example 1: utf8_encode('Kevin van Zonneveld');
        //   returns 1: 'Kevin van Zonneveld'

        if (argString === null || typeof argString === 'undefined') {
          return '';
        }

        var string = (argString + ''); // .replace(/\r\n/g, "\n").replace(/\r/g, "\n");
        var utftext = '',
          start, end, stringl = 0;

        start = end = 0;
        stringl = string.length;
        for (var n = 0; n < stringl; n++) {
          var c1 = string.charCodeAt(n);
          var enc = null;

          if (c1 < 128) {
            end++;
          } else if (c1 > 127 && c1 < 2048) {
            enc = String.fromCharCode(
              (c1 >> 6) | 192, (c1 & 63) | 128
            );
          } else if ((c1 & 0xF800) != 0xD800) {
            enc = String.fromCharCode(
              (c1 >> 12) | 224, ((c1 >> 6) & 63) | 128, (c1 & 63) | 128
            );
          } else { // surrogate pairs
            if ((c1 & 0xFC00) != 0xD800) {
              throw new RangeError('Unmatched trail surrogate at ' + n);
            }
            var c2 = string.charCodeAt(++n);
            if ((c2 & 0xFC00) != 0xDC00) {
              throw new RangeError('Unmatched lead surrogate at ' + (n - 1));
            }
            c1 = ((c1 & 0x3FF) << 10) + (c2 & 0x3FF) + 0x10000;
            enc = String.fromCharCode(
              (c1 >> 18) | 240, ((c1 >> 12) & 63) | 128, ((c1 >> 6) & 63) | 128, (c1 & 63) | 128
            );
          }
          if (enc !== null) {
            if (end > start) {
              utftext += string.slice(start, end);
            }
            utftext += enc;
            start = end = n + 1;
          }
        }

        if (end > start) {
          utftext += string.slice(start, stringl);
        }

        return utftext;
      },
     utf8_decode: function (str_data) {     
        //   example 1: utf8_decode('Kevin van Zonneveld');
        //   returns 1: 'Kevin van Zonneveld'

        var tmp_arr = [],
          i = 0,
          ac = 0,
          c1 = 0,
          c2 = 0,
          c3 = 0,
          c4 = 0;

        str_data += '';

        while (i < str_data.length) {
          c1 = str_data.charCodeAt(i);
          if (c1 <= 191) {
            tmp_arr[ac++] = String.fromCharCode(c1);
            i++;
          } else if (c1 <= 223) {
            c2 = str_data.charCodeAt(i + 1);
            tmp_arr[ac++] = String.fromCharCode(((c1 & 31) << 6) | (c2 & 63));
            i += 2;
          } else if (c1 <= 239) {
            // http://en.wikipedia.org/wiki/UTF-8#Codepage_layout
            c2 = str_data.charCodeAt(i + 1);
            c3 = str_data.charCodeAt(i + 2);
            tmp_arr[ac++] = String.fromCharCode(((c1 & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
            i += 3;
          } else {
            c2 = str_data.charCodeAt(i + 1);
            c3 = str_data.charCodeAt(i + 2);
            c4 = str_data.charCodeAt(i + 3);
            c1 = ((c1 & 7) << 18) | ((c2 & 63) << 12) | ((c3 & 63) << 6) | (c4 & 63);
            c1 -= 0x10000;
            tmp_arr[ac++] = String.fromCharCode(0xD800 | ((c1 >> 10) & 0x3FF));
            tmp_arr[ac++] = String.fromCharCode(0xDC00 | (c1 & 0x3FF));
            i += 4;
          }
        }

        return tmp_arr.join('');
    }      
    
    
}


