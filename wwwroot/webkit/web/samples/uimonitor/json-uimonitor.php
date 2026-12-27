<?php

	// Dados ficticios das telas de monitoramento.
	// Os valores variam com o relogio (ondas), para as medidas andarem em vez de pular.

	header('Cache-Control: no-store');

	$console = isset($_REQUEST['console']) ? $_REQUEST['console'] : '';
	$reply = array();
	$now = microtime(true);

	// onda entre min e max; seed desloca a fase de cada medida
	function ui_wave($min, $max, $seed=0, $period=20){
		global $now;
		$w = sin(($now / $period) * 6.2832 + $seed * 1.7) * 0.7 + sin(($now / ($period / 3.1)) * 6.2832 + $seed) * 0.3;
		return $min + ($max - $min) * (($w + 1) / 2);
	}
	// numero fixo para um texto: o mesmo id recebe sempre o mesmo valor
	function ui_fixed($text, $max){ return crc32($text) % $max; }

	function ui_string($name, $default=''){ return isset($_REQUEST[$name]) && is_string($_REQUEST[$name]) ? $_REQUEST[$name] : $default; }

	switch($console){

		// uso geral do servidor
		case 'hardware':
			$sum = 0;
			for($i=0; $i < 8; $i++){ $v = round(ui_wave(4, 96, $i, 14 + $i)); $reply['cpu'][$i] = $v; $sum += $v; }
			$reply['average'] = round($sum / 8);
			$reply['load'] = array(round(ui_wave(20, 95, 1, 15)), round(ui_wave(30, 75, 1, 30)), round(ui_wave(40, 60, 1, 60)));
			$total = 16777216;
			$used = round($total * ui_wave(0.32, 0.45, 2, 30)); $cached = round($total * ui_wave(0.20, 0.26, 3, 40));
			$buffer = round($total * 0.06); $shared = round($total * 0.03);
			$reply['ram'] = array('total' => $total, 'used' => $used, 'cached' => $cached, 'buffer' => $buffer, 'shared' => $shared, 'free' => $total - $used - $cached - $buffer - $shared);
			$reply['swap'] = array('total' => 4194304, 'used' => round(4194304 * ui_wave(0.05, 0.2, 4, 40)));
			break;

		// memoria em gb, para o grafico
		case 'ram':
			$reply = array('used' => round(ui_wave(5, 8, 2, 30), 2), 'cached' => round(ui_wave(3, 4.2, 3, 40), 2), 'shared' => 0.5);
			break;

		// trafego
		case 'rate':
			$reply = array('rx' => round(ui_wave(42e6, 95e6, 1, 18)), 'tx' => round(ui_wave(6e6, 21e6, 2, 13)));
			break;

		// sessao conectada: contadores acumulados desde a meia noite
		case 'session':
			$up = (int)$now - strtotime('today');
			$reply = array(
				'user' => 'cliente.demo', 'ifname' => 'ppp5', 'ipv4' => '100.64.0.18', 'ipv6' => '2001:db8:40:18::/64', 'mac' => '00:00:5E:00:53:12',
				'service' => 'internet', 'dev' => 'eth2', 'started' => date('d/m/Y').' 00:00:00', 'uptime' => gmdate('H:i:s', $up),
				'rx' => number_format($up * 8812345, 0, ',', '.'), 'tx' => number_format($up * 1623456, 0, ',', '.')
			);
			break;
		case 'attrs':
			$list = array('User-Name' => 'cliente.demo', 'Service-Type' => 'Framed-User', 'Framed-Protocol' => 'PPP', 'Framed-IP-Address' => '100.64.0.18', 'Framed-MTU' => '1492', 'Session-Timeout' => '86400', 'Rate-Limit' => '100M/20M');
			$i = 0;
			foreach($list as $k=>$v){ $i++; $reply[$i] = array('id' => $i, 'attr' => $k, 'value' => $v); }
			break;

		// colmeia de equipamentos, com filtro opcional
		case 'hosts':
			$limit = min(600, max(1, (int)ui_string('limit', '120')));
			$tech = ui_string('tech', 'all'); $kind = ui_string('kind', 'all'); $state = ui_string('state', 'all');
			$techs = array('ana', 'bruno', 'carla');
			$kinds = array('fibra', 'radio', 'vpn');
			for($i=1; $i <= $limit; $i++){
				$h = array('id' => $i, 'name' => 'equipamento-'.sprintf('%03d', $i), 'tech' => $techs[ui_fixed('t'.$i, 3)], 'kind' => $kinds[ui_fixed('k'.$i, 3)]);
				// 0=sem dados 1=bom ... os defeitos mudam de lugar a cada 6s
				$dice = ui_fixed('s'.$i.'-'.(int)($now / 6), 100);
				$h['status'] = ($dice < 3 ? 6 : ($dice < 7 ? 4 : ($dice < 12 ? 3 : 1)));
				$h['state'] = ($h['status'] == 6 ? 'off' : 'on');
				$h['latency'] = ($h['status'] == 6 ? 0 : $h['status'] * 7 + ui_fixed('l'.$i, 9));
				if($tech != 'all' && $h['tech'] != $tech) continue;
				if($kind != 'all' && $h['kind'] != $kind) continue;
				if($state != 'all' && $h['state'] != $state) continue;
				$reply[$i] = $h;
			}
			break;

		// sensores de cada equipamento
		case 'sensors':
			$names = array('Resposta', 'Processador', 'Memória', 'Disco', 'Temperatura', 'Interface 1', 'Interface 2', 'Fonte', 'Ventilador', 'Página web');
			for($i=1; $i <= 14; $i++){
				$row = array('id' => $i, 'name' => 'servidor-'.sprintf('%02d', $i), 'sensors' => array());
				$count = 4 + ui_fixed('c'.$i, 7);
				for($j=0; $j < $count; $j++){
					$dice = ui_fixed($i.'x'.$j.'-'.(int)($now / 10), 100);
					$row['sensors'][] = array('name' => $names[$j], 'status' => ($dice < 6 ? 2 : ($dice < 16 ? 1 : 0)), 'value' => 10 + ui_fixed($i.'v'.$j, 80));
				}
				$reply[$i] = $row;
			}
			break;

		// uso de cada nucleo por interrupcao: nivel de 0 a 9
		case 'heatmap':
			for($irq=40; $irq < 52; $irq++)
				for($cpu=0; $cpu < 16; $cpu++){
					$hot = (($irq * 3) % 16 == $cpu || ($irq * 7) % 16 == $cpu);
					$reply[$irq][$cpu] = (int)round($hot ? ui_wave(4, 9, $irq + $cpu, 12) : ui_wave(0, 2.4, $irq * $cpu, 9));
				}
			break;

		// nos de memoria
		case 'numa':
			for($i=0; $i < 4; $i++){
				$total = 33554432; $pc = round(ui_wave(20 + $i * 15, 50 + $i * 15, $i, 25));
				$reply[$i+1] = array('id' => $i+1, 'node' => 'Nó '.$i, 'total' => $total, 'free' => (int)($total * (100 - $pc) / 100), 'usage' => $pc, 'cpus' => ($i*8).'-'.($i*8+7), 'hit' => (int)($now * 91) + $i * 734551, 'miss' => (int)($now / 77) + $i * 1311);
			}
			break;

		// interfaces de rede
		case 'nics':
			$list = array(
				array('eth0', 'Internet', 'Adaptador Gigabit', 1, 1, 1000, 'full', 0), array('eth1', 'Rede local', 'Adaptador 10 Gigabit', 1, 1, 10000, 'full', 0),
				array('eth2', 'Telefonia', 'Adaptador Gigabit', 1, 1, 100, 'half', 0), array('eth3', 'Reserva', 'Adaptador Gigabit', 0, 0, 0, '', 0),
				array('eth1.100', 'Visitantes', 'Rede virtual', 1, 1, 10000, 'full', 100), array('eth4', 'Câmeras', 'Adaptador Gigabit', 1, 1, 1000, 'full', 0)
			);
			foreach($list as $k=>$v)
				$reply[$v[0]] = array('dev' => $v[0], 'name' => $v[1], 'model' => $v[2], 'status' => $v[3], 'link' => $v[4], 'speed' => $v[5], 'duplex' => $v[6], 'vlan' => $v[7], 'mac' => '00:00:5E:00:53:'.sprintf('%02X', 16 + $k));
			// o cabo da ultima interface cai e volta
			if(((int)($now / 8)) % 2) $reply['eth4']['link'] = 0;
			break;

		// topologia: uso dos nucleos, dos nos de memoria e fluxo interface -> nucleo
		case 'topology':
			for($i=0; $i < 16; $i++) $reply['threads'][$i] = array('user' => round(ui_wave(5, 55, $i, 11)), 'system' => round(ui_wave(2, 20, $i + 3, 7)));
			for($i=0; $i < 2; $i++) $reply['nodes'][$i] = round(ui_wave(30 + $i * 20, 55 + $i * 20, $i, 25));
			for($i=0; $i < 6; $i++) $reply['irqs'][$i] = array(($i * 3) % 16 => round(ui_wave(1, 9, $i, 8)), ($i * 5 + 1) % 16 => round(ui_wave(0, 5, $i + 9, 10)));
			break;

		// ultima leitura de um sensor
		case 'sensor':
			$ms = round(ui_wave(8, 46, 5, 16), 1);
			$level = ($ms < 25 ? 0 : ($ms < 38 ? 1 : 2));
			$reply = array('value' => $ms, 'level' => $level, 'quality' => max(0, (int)(100 - $ms)), 'time' => date('d/m/Y H:i:s'));
			break;

		// grafico pronto: em producao e' uma imagem do banco de historico, aqui e' um svg
		case 'graph':
			header('Content-Type: text/plain; charset=utf-8');
			$width = min(1600, max(200, (int)ui_string('width', '700')));
			$height = min(800, max(80, (int)ui_string('height', '220')));
			$period = ui_string('period', '1d');
			$start = ui_string('start'); $end = ui_string('end');
			if($start != '' && $end != '') $period = $start.' - '.$end;
			$period = htmlspecialchars($period, ENT_QUOTES, 'UTF-8');
			$left = 44; $bottom = $height - 22; $steps = 90; $points = '';
			$seed = ui_fixed($period, 1000);
			for($i=0; $i <= $steps; $i++){
				$v = 48 + sin($i / 9 + $seed) * 26 + sin($i / 2.7 + $seed * 2) * 9 + (ui_fixed($seed.'p'.$i, 100) - 50) / 12;
				$points .= round($left + ($width - $left - 10) * $i / $steps, 1).','.round($bottom - ($bottom - 12) * $v / 100, 1).' ';
			}
			echo '<svg xmlns="http://www.w3.org/2000/svg" width="',$width,'" height="',$height,'" font-family="Verdana" font-size="9" fill="#666">';
			for($i=0; $i <= 4; $i++){
				$y = round($bottom - ($bottom - 12) * $i / 4, 1);
				echo '<line x1="',$left,'" y1="',$y,'" x2="',$width-10,'" y2="',$y,'" stroke="#ddd"/><text x="',$left-6,'" y="',$y+3,'" text-anchor="end">',$i*25,'%</text>';
			}
			echo '<polygon points="',$left,',',$bottom,' ',$points,$width-10,',',$bottom,'" fill="#3a7bd5" fill-opacity="0.18"/>';
			echo '<polyline points="',$points,'" fill="none" stroke="#3a7bd5" stroke-width="1.5"/>';
			echo '<text x="',$width/2,'" y="',$height-6,'" text-anchor="middle">Período: ',$period,'</text></svg>';
			exit();
	}

	header('Content-Type: application/json');
	echo json_encode($reply);
