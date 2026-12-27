
/*
	bibliotecas de tempo e datas

*/
time = {};


// Recebe quantidade em segundos e retorna composicao em objeto
// contendo anos, meses, semanas, dias, horas, minutos e segundos
time.secs_to_parts = function(_secs){
     var _ret = {
          years: 0,
          months: 0,
          weeks: 0,
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          tdays: 0,
          thours: 0,
          input: _secs
     };

     // Exibir o uptime em tempo legivel
     // - conteantes - valores em segundos
     var c_year = 31536000;
     var c_month = 2592000;
     var c_week = 604800;
     var c_day = 86400;
     var c_hour = 3600;
     var c_minute = 60;

     // Total de dias
     if(_secs > c_day) _ret.tdays = stdlib.toint(_secs/c_day);
     // Total de horas
     if(_secs > c_hour) _ret.thours = stdlib.toint(_secs/c_hour);

     // Enquanto houver numeros para resumir
     // contagem de anos
     if(_secs >= c_year){
          _ret.years = stdlib.toint(_secs/c_year);
          _secs -= _ret.years * c_year;
     }
     // contagem de meses
     if(_secs >= c_month){
          _ret.months = stdlib.toint(_secs/c_month);
          _secs -= _ret.months * c_month;
     }
     // contagem de semanas
     if(_secs >= c_week){
          _ret.weeks = stdlib.toint(_secs/c_week);
          _secs -= _ret.weeks * c_week;
     }
     // contagem de dias
     if(_secs >= c_day){
          _ret.days = stdlib.toint(_secs/c_day);
          _secs -= _ret.days * c_day;
     }
     // contagem de horas
     if(_secs >= c_hour){
          _ret.hours = stdlib.toint(_secs/c_hour);
          _secs -= _ret.hours * c_hour;
     }
     // contagem de minutos
     if(_secs >= c_minute){
          _ret.minutes = stdlib.toint(_secs/c_minute);
          _secs -= _ret.minutes * c_minute;
     }
     _ret.seconds = _secs;
     return _ret;
}

/* converte segundos e horas minutos segundos hh:mm:ss */
time.sec2time = function(_ss){
	_ss = stdlib.toint(_ss);
	var _ret;

	// converter para horas
	var _w = 0;
	var _d = 0;
	var _h = 0;
	var _m = 0;
	var _s = 0;

	// descobrir horas
	if(_ss>=3600){
		_h = stdlib.toint(_ss / 3600);
		_ss -= (_h * 3600);
	}
	// descobrir minutos
	if(_ss>=60){
		_m = stdlib.toint(_ss / 60);
		_ss -= (_m * 60);
	}
	// segundos
	_s = _ss;

	// detectar dias
	if(_h>=24){
		// dias
		_d = stdlib.toint(_h/24);
		_h -= (_d*24);
	}
	// detectar semanas
	if(_d>=7){
		_w = stdlib.toint(_d/7);
		_d -= (_w*7);
	}

	// tempo por extenso
	_ret = '';
	if(_w) _ret = _w + 'w ';
	if(_d) _ret = _ret + _d + 'd ';

	// tempo de relogio digital
	_ret = _ret + (_h<10?'0'+_h:_h) +':'+ (_m<10?'0'+_m:_m) +':'+ (_s<10?'0'+_s:_s);
	return(_ret);
}

/* converte segundos e horas minutos segundos hh:mm:ss */
time.sec2timetext = function(_ss){
	//stdlib.debug("sec2timetext ["+_ss+"]", true);
	//return("?");
	
	_ss = stdlib.toint(_ss);
	var _ret;

	// converter para horas
	var _w = 0;
	var _d = 0;
	var _h = 0;
	var _m = 0;
	var _s = 0;

	// descobrir horas
	if(_ss>=3600){
		_h = stdlib.toint(_ss / 3600);
		_ss -= (_h * 3600);
	}
	// descobrir minutos
	if(_ss>=60){
		_m = stdlib.toint(_ss / 60);
		_ss -= (_m * 60);
	}
	// segundos
	_s = _ss;
	
	// detectar dias
	if(_h>=24){
		_d = stdlib.toint(_h/24);
		_h -= (_d*24);
	}
	// detectar semanas
	if(_d>=7){
		_w = stdlib.toint(_d/7);
		_d -= (_w*7);
	}
	
	// tempo por extenso
	_ret = {};
	if(_w) _ret[0] = _w + ' semana'+(_w>1?'s':'');
	if(_d) _ret[1] = _d + ' dia'+(_d>1?'s':'');
	if(_h) _ret[2] = _h + ' hora'+(_h>1?'s':'');
	if(_m) _ret[3] = _m + ' minuto'+(_m>1?'s':'');
	if(_s) _ret[4] = _s + ' segundo'+(_s>1?'s':'');
	if(stdlib.objcount(_ret)){
		_ret = stdlib.implode(', ',_ret);
	}else{
		_ret = '-';
	}
	_ret = stdlib.trim(_ret);
	return(_ret);		
}

// construir data baseado no timestamp
time.fromunixtime = function(_ts){
	_ts = stdlib.toint(_ts);

	var _ret = {};
	_ret.day = '';
	_ret.month = '';
	_ret.year = '';
	_ret.hour = '';
	_ret.minute = '';
	_ret.second = '';
	_ret.timestamp = _ts;
	_ret.unixdate = '';
	_ret.unixdatetime = '';
	_ret.brdate = '';
	_ret.brdatetime = '';
	_ret.gmt = '';
	_ret.locale = '';
	if(!_ts) return(_ret);
	// obter em ms
	if(_ts <= 1000000000000)_ts=(_ts*1000);

	// construir data
	var _date = new Date(_ts);
	
	_ret.gmt = _date.toGMTString();
	_ret.locale = _date.toLocaleString();
	_ret.day = _date.getDate(); _ret.day = _ret.day<10?'0'+_ret.day:_ret.day;
	_ret.month = _date.getMonth()+1; _ret.month = _ret.month<10?'0'+_ret.month:_ret.month;
	_ret.year = _date.getFullYear();
	_ret.hour = _date.getHours(); _ret.hour = _ret.hour<10?'0'+_ret.hour:_ret.hour;
	_ret.minute = _date.getMinutes(); _ret.minute = _ret.minute<10?'0'+_ret.minute:_ret.minute;
	_ret.second = _date.getSeconds(); _ret.second = _ret.second<10?'0'+_ret.second:_ret.second;

	_ret.unixdate = _ret.year + '-' + _ret.month + '-' + _ret.day;
	_ret.unixdatetime = _ret.unixdate + ' ' + _ret.hour + ':' + _ret.minute + ':' + _ret.second;

	_ret.brdate = _ret.day + '/' + _ret.month + '/' + _ret.year;
	_ret.brdatetime = _ret.brdate + ' ' + _ret.hour + ':' + _ret.minute + ':' + _ret.second;

	return(_ret);

}

// recebe uma string e retorna o numero de segundos representados nela
//var _TSC = 0;
time.readseconds = function(_str){

	_str = stdlib.trim(_str);
	//_TSC++;
	//if(_TSC>30) return(0);

	//stdlib.debug("RS ["+_str+"]", true);

	// apenas segundos
	if(stdlib.eregi('^[0-9]+$', _str)) return(stdlib.toint(_str));

	// segundo
	if(stdlib.eregi('^[0-9]+s$', _str)){
		return(stdlib.toint(_str));
	}

	// minuto
	if(stdlib.eregi('^[0-9]+m$', _str)){
		return(stdlib.toint(_str)*60);
	}
	// stdlib.debug("((("+_str+")))", true);

	// hora
	if(stdlib.eregi('^[0-9]+h$', _str)){
		return(stdlib.toint(_str)*60*60);
	}

	// dia
	if(stdlib.eregi('^[1-9]+d$', _str)){
		return(stdlib.toint(_str)*60*60*24);
	}
	// semana
	if(stdlib.eregi('^[1-9]+w$', _str)){
		return(stdlib.toint(_str)*60*60*24*7);
	}

	// tipo minutos e segundos 
	if(stdlib.eregi('^([0-9]+):(([0-5][0-9])|([0-9]))$', _str)){
		var parts = stdlib.explode(':', _str);
		var _s = 0;
		/* minutos e segundos nao podem ser maiores que 59 */
		parts[0] = stdlib.toint(parts[0]);
		parts[1] = stdlib.toint(parts[1]);
		_s += parts[0] * 60;
		_s += parts[1];
		return(_s);
	}


	// analise de tipo composto
	if(stdlib.instr(_str, ' ')){
		// traduzir possibilidades
		_str = stdlib.str_replace(' d', 'd', _str);
		_str = stdlib.str_replace('dias', 'dia', _str);
		_str = stdlib.str_replace('days', 'day', _str);
		_str = stdlib.str_replace('day', 'd', _str);
		_str = stdlib.str_replace('dia', 'd', _str);
		_str = stdlib.str_replace('di', 'd', _str);

		_str = stdlib.str_replace(' w', 'w', _str);
		_str = stdlib.str_replace('weeks', 'week', _str);
		_str = stdlib.str_replace('week', 'w', _str);

		_str = stdlib.str_replace(' h', 'h', _str);
		_str = stdlib.str_replace('hours', 'hour', _str);
		_str = stdlib.str_replace('hour', 'h', _str);
		_str = stdlib.str_replace('horas', 'hora', _str);
		_str = stdlib.str_replace('hora', 'h', _str);

		_str = stdlib.str_replace(' m', 'm', _str);
		_str = stdlib.str_replace('minutes', 'minute', _str);
		_str = stdlib.str_replace('minute', 'm', _str);
		_str = stdlib.str_replace('minutos', 'minuto', _str);
		_str = stdlib.str_replace('minuto', 'm', _str);
		_str = stdlib.str_replace('min', 'm', _str);

		_str = stdlib.str_replace(' s', 's', _str);
		_str = stdlib.str_replace('seconds', 'second', _str);
		_str = stdlib.str_replace('second', 's', _str);
		_str = stdlib.str_replace('segundos', 'segundo', _str);
		_str = stdlib.str_replace('segundo', 's', _str);
		_str = stdlib.str_replace('seg', 's', _str);
		_str = stdlib.str_replace('sec', 's', _str);
		//stdlib.debug("Str=["+_str+"]");
		//return(0);
		var _list = stdlib.explode(' ', _str);
		var _idx;
		var _t = 0;
		for(_idx in _list){
			//stdlib.debug("Callback ["+_list[_idx]+"]", true);
			_t += time.readseconds(_list[_idx]);
			break;
		}
		return(_t);
	}

	// tipo hora minutos e segundos 
	if(stdlib.eregi('^([0-9]+):(([0-5][0-9])|([0-9])):(([0-5][0-9])|([0-9]))$', _str)){
		var parts = stdlib.explode(':', _str);
		var _s = 0;
		/* minutos e segundos nao podem ser maiores que 59 */
		parts[0] = stdlib.toint(parts[0]);
		parts[1] = stdlib.toint(parts[1]);
		parts[2] = stdlib.toint(parts[2]);
		_s += parts[0] * 60 * 60;
		_s += parts[1] * 60;
		_s += parts[2];
		return(_s);
	}


	// sem verificacao
	return(0);

}


/* ----------------------------------------- DATAS ------------------------ */
date = {};

// recebe uma data em string e retorna objeto com seus detalhes
date.load = function(str){
	var _r = {
		valid: 0,
		day: 0,
		month: 0,
		year: 0,
		num: 0,
		hour: 0,
		minute: 0,
		second: 0,
		time: '',
		type: 0,
		timestamp: 0,
		unixdate: '',
		unixdatetime: '',
		brdate: '',
		brdatetime: ''
	};

	str = stdlib.trim(str);
	if(str=='') return(_r);
	
	// detectar hora
	var _hms = '([0-1]?[0-9]|[2][0-3]):([0-5]?[0-9]):([0-5]?[0-9])'; // h:m:s
	var _hm = '([0-1]?[0-9]|[2][0-3]):([0-5]?[0-9])'; // h:m:s
	
	// tipo data unix
	if(stdlib.eregi("^([0-9]{4})-(0?[1-9]|1[0-2])-([0-9]|[0,1,2][0-9]|3[0,1])$", str)){
		_r.type = 1;
		var _x = stdlib.explode("-", str);
		_r.year = stdlib.toint(_x[0]);
		_r.month = stdlib.toint(_x[1]);
		_r.day = stdlib.toint(_x[2]);
	}

	// tipo data/hora(h:m:s) unix
	if(stdlib.eregi("^([0-9]{4})-(0?[1-9]|1[0-2])-([0-9]|[0,1,2][0-9]|3[0,1]) ([0-1]?[0-9]|[2][0-3]):([0-5]?[0-9]):([0-5]?[0-9])$", str)){
		_r.type = 2;
		var _m = stdlib.explode(" ", str);
		var _x = stdlib.explode("-", _m[0]);
		_r.year = stdlib.toint(_x[0]);
		_r.month = stdlib.toint(_x[1]);
		_r.day = stdlib.toint(_x[2]);

		var _t = stdlib.explode(":", _m[1]);
		_r.hour = stdlib.toint(_t[0]);
		_r.minute = stdlib.toint(_t[1]);
		_r.second = stdlib.toint(_t[2]);

	}
	// tipo data/hora(h:m) unix
	if(stdlib.eregi("^([0-9]{4})-(0?[1-9]|1[0-2])-([0-9]|[0,1,2][0-9]|3[0,1]) "+_hm+"$", str)){
		_r.type = 3;
		var _m = stdlib.explode(" ", str);
		var _x = stdlib.explode("-", _m[0]);
		_r.year = stdlib.toint(_x[0]);
		_r.month = stdlib.toint(_x[1]);
		_r.day = stdlib.toint(_x[2]);

		var _t = stdlib.explode(":", _m[1]);
		_r.hour = stdlib.toint(_t[0]);
		_r.minute = stdlib.toint(_t[1]);
		_r.second = 0;
	}

	// tipo data brasileira
	if(stdlib.eregi("^([0-9]|[0,1,2][0-9]|3[0,1])/(0?[1-9]|1[0-2])/([0-9]{4}|[0-9]{2})$", str)){
		_r.type = 4;
		var _x = stdlib.explode("/", str);
		_r.year = stdlib.toint(_x[2]);
		_r.month = stdlib.toint(_x[1]);
		_r.day = stdlib.toint(_x[0]);
	}
	// tipo data/hora(h:m:s) brasileira
	if(stdlib.eregi("^([0-9]|[0,1,2][0-9]|3[0,1])/(0?[1-9]|1[0-2])/([0-9]{4}|[0-9]{2}) "+_hms+"$", str)){
		_r.type = 5;
		var _m = stdlib.explode(" ", str);
		var _x = stdlib.explode("/", _m[0]);
		_r.year = stdlib.toint(_x[2]);
		_r.month = stdlib.toint(_x[1]);
		_r.day = stdlib.toint(_x[0]);

		var _t = stdlib.explode(":", _m[1]);
		_r.hour = stdlib.toint(_t[0]);
		_r.minute = stdlib.toint(_t[1]);
		_r.second = stdlib.toint(_t[2]);

	}
	// tipo data/hora(h:m:s) brasileira
	if(stdlib.eregi("^([0-9]|[0,1,2][0-9]|3[0,1])/(0?[1-9]|1[0-2])/([0-9]{4}|[0-9]{2}) "+_hm+"$", str)){
		_r.type = 6;
		var _m = stdlib.explode(" ", str);
		var _x = stdlib.explode("/", _m[0]);
		_r.year = stdlib.toint(_x[2]);
		_r.month = stdlib.toint(_x[1]);
		_r.day = stdlib.toint(_x[0]);

		var _t = stdlib.explode(":", _m[1]);
		_r.hour = stdlib.toint(_t[0]);
		_r.minute = stdlib.toint(_t[1]);
		_r.second = 0;

	}

	// ano de 4 digitos
	if(_r.year < 100) _r.year += (_r.year<50? 2000: 1951);

	// varificar se a data é valida
	if(_r.year && _r.month && _r.day) _r.valid = 1;
	// validar hora,min,seg
	if(_r.hour>23)_r.hour = 0;
	if(_r.minute>59)_r.minute = 0;
	if(_r.second>59)_r.second = 0;

	// formatacoes simples
	_r.smonth = (_r.month<=9?'0':'')+_r.month;
	_r.sday = (_r.day<=9?'0':'')+_r.day;
	_r.syear = (_r.year < 2000? _r.year - 1900 : _r.year-2000);
	
	_r.shour = (_r.hour<=9?'0':'')+_r.hour;
	_r.sminute = (_r.minute<=9?'0':'')+_r.minute;
	_r.ssecond = (_r.second<=9?'0':'')+_r.second;
	
	// criar formatacoes
	_r.time = _r.shour+':'+_r.sminute+':'+_r.ssecond;

	_r.unixdate = _r.year + '-' + _r.smonth + '-' + _r.sday;
	_r.unixdatetime = _r.unixdate + ' ' + _r.time;

	_r.brdate = _r.sday + '/' + _r.smonth + '/' + _r.year;
	_r.brdatetime = _r.brdate + ' ' + _r.time;

	// numero da data
	_r.num = stdlib.toint(_r.year + '' + _r.smonth + '' +_r.sday);

	// depuracao temporaria
	//stdlib.debug(stdlib.debugobj(_r), true);
	return(_r);
}

// retorna o dia de hoje
date.today = function(){
	var _xdate = new Date();
	var _r = {};
	_r.day = _xdate.getDate();
	_r.month = _xdate.getMonth()+1;
	_r.year = _xdate.getFullYear();
	_r.unixdate = _r.year + '-' + (_r.month<9?'0':'')+_r.month + '-' + (_r.day<9?'0':'')+_r.day;
	_r.brdate = (_r.day<9?'0':'')+_r.day + '/' + (_r.month<9?'0':'')+_r.month + '/' + _r.year;
	_r.num = stdlib.toint(_r.year + '' +(_r.month<=9?'0':'')+ _r.month + '' + (_r.day<=9?'0':'')+_r.day);
	
	//stdlib.debug(stdlib.debugobj(_r), true);
	return(_r);
}

// retorna o numero de dias no mes
date.monthdays = function(_year, _month){
	_month = stdlib.toint(_month);
	_year = stdlib.toint(_year);
	if(!_month||!_year){
		var _t = date.today();
		_month = _t.month;
		_year = _t.year;
	}
	var _d = (new Date(_year, _month, 0)).getDate();
	return(_d);
}

// dia da semana
date.weekday = function(_year, _month, _day){
	_month = stdlib.toint(_month);
	_year = stdlib.toint(_year);
	_day = stdlib.toint(_day);
	if(!_month||!_year){
		var _t = date.today();
		_month = _t.month;
		_year = _t.year;
		_day = _t.day;
	}

	// criar objeto para referencia
	if(_day==31) _day = 0;
	var _x = new Date();
	_month--;
	_x.setFullYear(_year);
	_x.setDate(_day);
	_x.setMonth(_month);

	// dia da semana, Sunday is 0, Monday is 1
	var _week_day = _x.getDay();
	return(_week_day);
}

// retornar data formatada
date.format = function(_date, _format){
	var _obj = date.load(_date);
	var _r = _obj.brdate;
	_format = stdlib.trim(_format);

	if(_obj.valid){
		_format = _format.replace('dd',_obj.sday);
		_format = _format.replace('mm',_obj.smonth);
		_format = _format.replace('yyyy',_obj.year);
		_format = _format.replace('yy',_obj.syear);
		_format = _format.replace('hh',_obj.shour);
		_format = _format.replace('ii',_obj.sminute);
		_format = _format.replace('ss',_obj.second);
		_format = _format.replace('i',_obj.minute);
		_format = _format.replace('s',_obj.ssecond);
		_format = _format.replace('d',_obj.day);
		_format = _format.replace('m',_obj.month);
		_r = _format;
	}

	return(_r);
}

// converte data em formato numerico, ex: 17/02/2011 = 20110217
date.tonum = function(_date){
	var _t = date.load(_date);
	var _n = stdlib.toint(_t.year + '' +(_t.month<=9?'0':'')+ _t.month + '' + (_t.day<=9?'0':'')+_t.day);
	return(_n);
}



