
// labels - idioma

// dias da semana
jsmenu_calendar_weeks = {
	 1: jlang('_sunday'),
	 2: jlang('_monday'),
	 3: jlang('_tuesday'),
	 4: jlang('_wednesday'),
	 5: jlang('_thursday'),
	 6: jlang('_friday'),
	 7: jlang('_saturday')
};

// meses
jsmenu_calendar_months = {
	1: jlang('january'),
	2: jlang('february'),
	3: jlang('march'),
	4: jlang('april'),
	5: jlang('may'),
	6: jlang('june'),
	7: jlang('july'),
	8: jlang('august'),
	9: jlang('september'),
	10: jlang('october'),
	11: jlang('november'),
	12: jlang('december')
};

// meses abreviados
jsmenu_jcalendar_monthshorts = {
	1: jlang('_january'),
	2: jlang('_february'),
	3: jlang('_march'),
	4: jlang('_april'),
	5: jlang('_may'),
	6: jlang('_june'),
	7: jlang('_july'),
	8: jlang('_august'),
	9: jlang('_september'),
	10: jlang('_october'),
	11: jlang('_november'),
	12: jlang('_december')
};


function jsmenu_build_calendar(_nid){

	// carregar variaveis
	var _today = date.today();						// objeto data atual
	var _today_date = _today.unixdate;				// data string atual
	var _date_act = jsmenu_list[_nid].date;			// data escolhida pelo programador - string
	var _date_setid = _date_act;
	var _date = _today;
	if(stdlib.getdom(jsmenu_list[_nid].setid)) _date_setid = stdlib.trim(stdlib.getvalue(jsmenu_list[_nid].setid));
	
	// primeiro, data do setid
	if(_date_setid!=''){
		_ev = date.load(_date_setid);
		if(_ev.valid){
			_date = _ev;
		}else{
			stdlib.debug("invalid setid: "+_date_setid+'='+stdlib.debugobj(_ev), true);
		}
	}
	// segundo, data especificada no codigo
	if(!_date.valid) _date = date.load(_date_act);

	// terceiro, data de hoje
	if(!_date.valid) _date = _today;

	// coletar mes e ano atual a ser exibido no calendario
	jsmenu_list[_nid].cur_month = _date.month;
	jsmenu_list[_nid].cur_year = _date.year;

	// coletar mes, ano e dia selecionado atual
	jsmenu_list[_nid].sel_day = _date.day;
	jsmenu_list[_nid].sel_month = _date.month;
	jsmenu_list[_nid].sel_year = _date.year;

	// _date conterá objeto do dia atual
	jsmenu_list[_nid].today = _today_date;
	jsmenu_list[_nid].date = _date.unixdate;

	var html = '';
	
	// conteudo
	//html += '<div class="jsmenu_color_container" onselectstart="return false;">';

	// barra de titulo
	html += "<div class='jsmenu_toolbar'>";
	
		// botoes de avançar e voltar
		//jsmenu_calendar_iphone_left
		html +='<div class="jsmenu_previusmonth"';
		html +=' onclick="jsmenu_calendar_monthmove('+_nid+', 0);"';
		html +=' onmousedown="jsmenu_calendar_automove('+_nid+', 0, true);"';
		html +=' onmouseup="jsmenu_calendar_automove('+_nid+', 0, false);"';
		html +='></div>';
		
		
		// botao de proximo mes
		html +='<div class="jsmenu_nextmonth"';
		html +=' onclick="jsmenu_calendar_monthmove('+_nid+', 1);"';
		html +=' onmousedown="jsmenu_calendar_automove('+_nid+', 1, true);"';
		html +=' onmouseup="jsmenu_calendar_automove('+_nid+', 1, false);"';
		html += '></div>';

		// botao de retroceder ano
		html +='<div class="jsmenu_previusyear"';
		html +=' onclick="jsmenu_calendar_yearmove('+_nid+', 0);"';
		html +=' onmousedown="jsmenu_calendar_automove('+_nid+', 2, true);"';
		html +=' onmouseup="jsmenu_calendar_automove('+_nid+', 2, false);"';
		html += '></div>';

		// botao de proximo ano
		html +='<div class="jsmenu_nextyear"';
		html +=' onclick="jsmenu_calendar_yearmove('+_nid+', 1);"';
		html +=' onmousedown="jsmenu_calendar_automove('+_nid+', 3, true);"';
		html +=' onmouseup="jsmenu_calendar_automove('+_nid+', 3, false);"';
		html += '></div>';


		// botao de hoje
		html += '<div class="jsmenu_today" onclick="jsmenu_calendar_today('+_nid+')">Hoje</div>';


		// botao de fechar
		html += '<div class="jsmenu_close" onclick="jsmenu_close('+_nid+')"></div>';

		// barra com mes e ano selecionado
		//html += '<div class="jsmenu_currentmonthyear">';
		html += '<div class="jsmenu_currentmonth" id="'+jsmenu_list[_nid].cal_month_id+'"></div>';
		html += '<div class="jsmenu_currentyear" id="'+jsmenu_list[_nid].cal_year_id+'"></div>';
		//html += '</div>';
		
		// barra de legendas de semanas
		html += "<div class='jsmenu_weeklabels'>";
		for(var _i in jsmenu_calendar_weeks){
			var _l = jsmenu_calendar_weeks[_i];
			html += '<div>'+_l+'</div>';
		}
		html += '</div>';
	
	html += "</div>";

	// tabela de dias
	html += '<div class="jsmenu_monthcontent" id="'+jsmenu_list[_nid].cal_monthcontent_id+'">';
	html += '</div>'; // fim tabela dias

	stdlib.set_html(jsmenu_list[_nid].domid, html);

	// imprimir mes
	jsmenu_build_calendar_content(_nid);

}


// preencher calendario com o mes corrente
function jsmenu_build_calendar_content(_nid){
	var html = '';

	// carregar variaveis - HOJE
	var _today = date.today();						// objeto data atual
	var _today_day = _today.day;
	var _today_month = _today.month;
	var _today_year = _today.year;

	// SELECIONADA
	var _sel_day = jsmenu_list[_nid].sel_day;
	var _sel_month = jsmenu_list[_nid].sel_month;
	var _sel_year = jsmenu_list[_nid].sel_year;

	// CORRENTE
	var _cur_month = jsmenu_list[_nid].cur_month;
	var _cur_year = jsmenu_list[_nid].cur_year;
	var _last = date.monthdays(_cur_year, _cur_month);

	// lista com dias a serem impressos no calendario
	var _cal_days = {}; var _cal_count = 0;

	// criar objeto para referencia
	var _cal = new Date();

	_cal.setFullYear(_cur_year);
	_cal.setDate(1);
	_cal.setMonth(_cur_month-1);

	// dia da semana, Sunday is 0, Monday is 1
	var _week_fday = date.weekday(_cur_year, _cur_month, 1);
	var _week_lday = date.weekday(_cur_year, _cur_month, _last);

	// determinar mes e ano no cabeçalho do calendario
	stdlib.set_html(jsmenu_list[_nid].cal_month_id, jsmenu_calendar_months[_cur_month]);
	stdlib.set_html(jsmenu_list[_nid].cal_year_id, _cur_year);

	// preencher primeira linha com dias do mes anterior
	if(_week_fday){
		var _x_month = _cur_month -1;
		var _x_year = _cur_year;
		if(!_x_month){ _x_year--; _x_month = 12; }
		// descobrir ultimo dia do mes
		var _x_last = date.monthdays(_x_year, _x_month);
		var _back = (_x_last - _week_fday) + 1;
		for(var _j=_back;_j<=_x_last;_j++) _cal_days[_cal_count++] = {year: _x_year, month: _x_month, day: _j, type: -1};
	}

	// preencher dias correntes
	for(var _j=1;_j<=_last;_j++){
		_cal_days[_cal_count++] = {year: _cur_year, month: _cur_month, day: _j, type: 0};	
	}

	// preencher proximo mes na ultima linha, apenas quando cair entre domingo e sexta
	if(_week_lday < 6){
		var _x_month = _cur_month +1;
		var _x_year = _cur_year;
		if(_x_month>12){ _x_year++; _x_month = 1; }
		// 6 - wd
		var _more = 6 - _week_lday;
		// incrementar dias do proximo mes
		for(var _j=1;_j<=_more;_j++) _cal_days[_cal_count++] = {year: _x_year, month: _x_month, day: _j, type: 1};
	}

	html += "<table>";
	var _j = 1;
	for(var _i in _cal_days){
		if(_j==1) html += "<tr>"; _j++;
		
		var _x = _cal_days[_i];
		var _selected = 0;
		var _permit = jsmenu_calendar_permit(_nid, _x.year, _x.month, _x.day);
		
		// verificar se é feriado
		var _holiday = js_calendar_holiday(_nid, _x.year, _x.month, _x.day);

		var _css = '';
		// dia em outro mes
		if(_x.type!=0) _css = 'jsmenu_calendar_othermonth';
		// dia atual
		if(_x.day == _today_day && _x.month == _today_month && _x.year == _today_year) _css = 'jsmenu_calendar_today';
		if(_x.day == _sel_day && _x.month == _sel_month && _x.year == _sel_year){
			_css = 'jsmenu_calendar_selected';
			_selected = 1;
		}
		if(_holiday && !_selected) _css = 'jsmenu_calendar_holiday';
		if(!_permit && !_holiday) _css = 'jsmenu_calendar_disabled';
		
		if(_css!='') _css = ' class="'+_css+'"';
		html+='<td><span'+_css;
		if(_permit) html+=' onclick="jsmenu_calendar_set('+_nid+','+_x.year+','+_x.month+','+_x.day+', true);"';
		html+='>'+_x.day+'</span></td>';

		
		if(_j==8){_j=1; html+="</tr>"}
	}
	html += "</table>";
	
	stdlib.set_html(jsmenu_list[_nid].cal_monthcontent_id, html);
}

// avançar/voltar automaticamente
function jsmenu_calendar_automove(_nid, _dir, _action){
	_action = (_action?1:0);
	if(jsmenu_list[_nid].automove_interval){
		window.clearTimeout(jsmenu_list[_nid].automove_interval);
		window.clearTimeout(jsmenu_list[_nid].automove_interim);
	}
	jsmenu_list[_nid].automove_interval = 0;
	jsmenu_list[_nid].automove_count = 0;
	var _delay = 600;
	if(_action){
		jsmenu_list[_nid].automove_interval = window.setTimeout(function(){ jsmenu_calendar_automove_start(_nid, _dir); }, _delay);
	}
}

// evento inicializador de movimento automatico
function jsmenu_calendar_automove_start(_nid, _dir){
	// automove_interim
	var _delay = 300;
	jsmenu_list[_nid].automove_count++;
	if(jsmenu_list[_nid].automove_count>=6) _delay = 200;
	if(jsmenu_list[_nid].automove_count>=12) _delay = 180;
	if(jsmenu_list[_nid].automove_count>=18) _delay = 150;
	if(jsmenu_list[_nid].automove_count>=24) _delay = 120;
	if(jsmenu_list[_nid].automove_count>=30) _delay = 100;
	if(jsmenu_list[_nid].automove_count>=36) _delay = 90;
	if(jsmenu_list[_nid].automove_count>=42) _delay = 80;
	if(jsmenu_list[_nid].automove_count>=48) _delay = 70;
	if(jsmenu_list[_nid].automove_count>=54) _delay = 50;
	if(jsmenu_list[_nid].automove_count>=60) _delay = 40;

	if(jsmenu_list[_nid].automove_interim) window.clearTimeout(jsmenu_list[_nid].automove_interim);
	jsmenu_list[_nid].automove_interim = window.setTimeout(function(){ jsmenu_calendar_automove_start(_nid, _dir); }, _delay);

	// mover
	switch(_dir){
		case 0: case 1:
			jsmenu_calendar_monthmove(_nid, _dir);
			break;
		case 2: case 3:
			jsmenu_calendar_yearmove(_nid, _dir-2);
			break;
	}
}

// avançar/voltar meses
function jsmenu_calendar_monthmove(_nid, _dir){

	// cancelar movimento quando onclick disparado apos automoves
	if(jsmenu_list[_nid].automove_noclick){
		jsmenu_list[_nid].automove_noclick = 0;
		return;
	}


	_dir = (_dir?1:0);
	jsmenu_list[_nid].automove_count++;

	// CORRENTE
	var _cur_month = jsmenu_list[_nid].cur_month;
	var _cur_year = jsmenu_list[_nid].cur_year;

	if(_dir){
		_cur_month++;
	}else{
		_cur_month--;
	}
	if(!_cur_month){_cur_month=12; _cur_year--;}
	if(_cur_month>12){_cur_month=1; _cur_year++;}

	// atualizar
	jsmenu_list[_nid].cur_month = _cur_month;
	jsmenu_list[_nid].cur_year = _cur_year;

	// imprimir mes
	jsmenu_build_calendar_content(_nid);

}


// avançar/voltar ano
function jsmenu_calendar_yearmove(_nid, _dir){

	// cancelar movimento quando onclick disparado apos automoves
	if(jsmenu_list[_nid].automove_noclick){
		jsmenu_list[_nid].automove_noclick = 0;
		return;
	}


	_dir = (_dir?1:0);
	jsmenu_list[_nid].automove_count++;

	// CORRENTE
	var _cur_year = jsmenu_list[_nid].cur_year;

	if(_dir){
		_cur_year++;
	}else{
		_cur_year--;
	}

	// atualizar
	jsmenu_list[_nid].cur_year = _cur_year;

	// imprimir mes
	jsmenu_build_calendar_content(_nid);

}


// selecionar esta data
function jsmenu_calendar_set(_nid,_y,_m,_d, _permit_close){
	if('undefined'==typeof(_permit_close)) _permit_close = true;
	_permit_close = (_permit_close?1:0);
	var _permit = jsmenu_calendar_permit(_nid, _y, _m, _d);

	// SELECIONADA
	if(_permit){
		jsmenu_list[_nid].sel_day = _d;
		jsmenu_list[_nid].sel_month = _m;
		jsmenu_list[_nid].sel_year = _y;	
	}
	
	// CORRENTE
	jsmenu_list[_nid].cur_month = _m;
	jsmenu_list[_nid].cur_year = _y;

	// valor
	var _date = _y+'-'+_m+'-'+_d;
	if(_permit) jsmenu_list[_nid].date = _date;
	
	// formatada
	var _fdate = _date;
	if(jsmenu_list[_nid].format!=''){
		_fdate = date.format(_date, jsmenu_list[_nid].format);
	}

	// formatar e salvar no setid
	var _setid = jsmenu_list[_nid].setid;
	var _inputid = jsmenu_list[_nid].inputid;
	var _ndate = date.load(_date);
	if(_setid!='' && _permit){
		if(_ndate.valid){
			// salvar no input
			stdlib.setvalue(_setid, _fdate);
		}
	}
	// atualizar eventos do input
	if(_inputid) uform_input_sync(_inputid, 'cal');

	// imprimir mes com selecao
	jsmenu_build_calendar_content(_nid);

	// onclick
	// fechamento: -1 (obedece selclose), 0=nao fechar, 1=fechar
	var _xclose = 0;
	if(_permit && 'function'==typeof(jsmenu_list[_nid].onclick)){
		var _obj = _ndate;
		_obj.date = _date;
		_obj.fdate = _fdate;
		_obj.day = _d;
		_obj.month = _m;
		_obj.year = _y;
		var _pclose = jsmenu_list[_nid].onclick(_nid, _fdate, _obj);
		switch(_pclose){
			case '1': case 1: case true: _xclose = 1; break;
			case '0': case 0: case false: _xclose = 0; break;
		}
	}

	// concluir em caso de fechamento proibido
	//stdlib.debug("_permit_close="+_permit_close, true);
	if(!_permit_close) return;

	// fechamento solicitado pelo programador
	if(jsmenu_list[_nid].selclose||_xclose) jsmenu_close(_nid);

}

// verificar se o dia é feriado
function js_calendar_holiday(_nid, _y, _m, _d){
	// verificar se é feriado
	var _holiday = 0;
	if(jsmenu_list[_nid].holidays_count){
		var _ix;
		for(_ix in jsmenu_list[_nid].holidays){
			var _ho = jsmenu_list[_nid].holidays[_ix];
			if(_ho.day == _d && _ho.month == _m && (!_ho.year || _ho.year == _y)){
				_holiday = 1;
			}
		}
	}
	return(_holiday);
}


// verificar se o dia é permitido
function jsmenu_calendar_permit(_nid, _year, _month, _day){
	var _r = true;
	var _date = _year + '-' + _month + '-' + _day;
	//if(stdlib.rrandom(1,6)==4) _r = false;

	// versao numerica do dia atual e proposto
	var _t = date.today();
	var _tn = _t.num;
	var _an = date.tonum(_date);


	// descobrir dia da semana associado
	var _wd = date.weekday(_year, _month, _day);
	var _ww = '';
	switch(_wd){
		case 0: _ww = 'sunday'; break;
		case 1: _ww = 'mondey'; break;
		case 2: _ww = 'tuesday'; break;
		case 3: _ww = 'wednesday'; break;
		case 4: _ww = 'thursday'; break;
		case 5: _ww = 'friday'; break;
		case 6: _ww = 'saturday'; break;
	}
	var _holiday = js_calendar_holiday(_nid, _year, _month, _day);
	if(_holiday) _ww = 'holiday';

	// analisar passado
	if(!jsmenu_list[_nid].permits['past']) if(_an<_tn) return(false);

	// analisar hoje
	if(!jsmenu_list[_nid].permits['today']) if(_an==_tn) return(false);

	// analisar futuro
	if(!jsmenu_list[_nid].permits['future']) if(_an>_tn) return(false);

	// data minima min_date
	if(jsmenu_list[_nid].min_date!=''){
		var _m = date.load(jsmenu_list[_nid].min_date);
		if(_an<_m.num) return(false);
	}
	
	// data maxima max_date
	if(jsmenu_list[_nid].max_date!=''){
		var _m = date.load(jsmenu_list[_nid].max_date);
		if(_an>_m.num) return(false);
	}


	if(_ww!=''){
		var _v = jsmenu_list[_nid].permits[_ww];
		if(!_v) _r = false;
	}

	return(_r);
}

// botao para mover para hoje
function jsmenu_calendar_today(_nid){
	var _t = date.today();
	jsmenu_calendar_set(_nid,_t.year,_t.month,_t.day, false);
}
