<?php

	// Dados ficticios das telas de mapa de atividade. Nada e' lido do servidor: os numeros
	// saem do relogio e da posicao da celula, e os enderecos sao os reservados a documentacao.

	header('Cache-Control: no-store');

	$console = isset($_REQUEST['console']) ? $_REQUEST['console'] : '';
	$now = time();

	// numero de 0 a 1, sempre o mesmo para a mesma chave
	function hm_dice($key){ return (crc32($key) % 10007) / 10007; }

	// oscilacao suave entre $min e $max, cada chave no seu ritmo
	function hm_wave($key, $min, $max, $now){
		$turn = 40 + hm_dice('r'.$key) * 80;
		$part = (sin($now * 6.2832 / $turn + hm_dice('p'.$key) * 6.2832) + 1) / 2;
		return $min + ($max - $min) * $part;
	}

	$reply = array();
	switch($console){

		// clientes de fibra de uma porta: 128 posicoes
		case 'onus':
			$port = isset($_REQUEST['port']) ? min(8, max(1, (int)$_REQUEST['port'])) : 1;
			$cells = array(); $total = 0; $on = 0;
			for($i=0; $i < 128; $i++){
				$key = 'o'.$port.'-'.$i;
				if(hm_dice('v'.$key) > 0.86){ $cells[] = array('kind' => false, 'label' => 'Posição '.($i+1).': livre'); continue; }
				$off = hm_dice('d'.$key) > 0.95;
				$signal = $off ? 0 : -17 - hm_dice('s'.$key) * 10.5;
				$rate = $off ? 0 : round(pow(hm_dice('t'.$key), 4) * hm_wave($key, 60, 480, $now), 1);
				$total += $rate; $on += $off ? 0 : 1;
				$cells[] = array(
					'kind' => $off ? 3 : ($signal < -26 ? 2 : 0), 'value' => $rate, 'rate' => $rate,
					'name' => 'cliente-'.(1000 + $port * 200 + $i), 'position' => $i + 1, 'signal' => $off ? '-' : number_format($signal, 1, ',', '').' dBm',
					'label' => 'cliente-'.(1000 + $port * 200 + $i).': '.($off ? 'fora do ar' : number_format($rate, 1, ',', '.').' Mbps')
				);
			}
			$reply = array('cells' => $cells, 'note' => $on.' clientes no ar', 'note_right' => '<i>'.number_format($total / 1000, 2, ',', '.').' Gbps</i> na porta');
			break;

		// os 256 enderecos de um bloco /24
		case 'block':
			$cells = array();
			for($i=0; $i < 256; $i++){
				$dice = hm_dice('b'.$i);
				$kind = ($i == 0 || $i == 255) ? 3 : ($i == 1 ? 2 : ($i >= 200 && $i < 232 ? 1 : ($dice < 0.68 ? 0 : false)));
				$rate = $kind === 0 || $kind === 2 ? round(pow(hm_dice('n'.$i), 3) * hm_wave('b'.$i, 20, 400, $now)) : 0;
				$cells[] = array('kind' => $kind, 'value' => $kind === 1 || $kind === 3 ? 6 : $rate / 12, 'rate' => $rate);
			}
			$reply = array('cells' => $cells);
			break;

		// pontos de presenca da rede
		case 'pops':
			$names = array('Centro', 'Norte', 'Sul', 'Leste', 'Oeste', 'Serra');
			$reply = array('main' => array('kind' => array(), 'value' => array(), 'rate' => array()), 'pops' => array(), 'traffic' => 0, 'alerts' => 0);
			for($i=0; $i < 480; $i++){
				$dice = hm_dice('m'.$i);
				$rate = round(pow(hm_dice('a'.$i), 5) * hm_wave('m'.$i, 1, 22, $now), 1);
				$reply['main']['kind'][] = $dice > 0.96 ? 2 : ($dice > 0.88 ? 1 : 0);
				$reply['main']['value'][] = $rate;
				$reply['main']['rate'][] = $rate;
				$reply['traffic'] += $rate;
			}
			foreach($names as $n => $name){
				$down = $n == 3 ? round(hm_wave('w'.$n, 2, 9, $now)) : round(hm_wave('w'.$n, 0, 1.4, $now));
				$slow = round(hm_wave('l'.$n, 2, 12, $now));
				$reply['alerts'] += $down;
				$reply['pops'][] = array('name' => $name, 'shares' => array(0 => 100 - $down - $slow, 1 => $slow, 2 => $down));
			}
			$reply['traffic'] = round($reply['traffic'] / 14, 1);
			break;

		// conteineres de quatro servidores: uso de processador em %
		case 'containers':
			$roles = array('web', 'fila', 'banco', 'cache', 'relatorio', 'agente');
			for($n=0; $n < 4; $n++){
				$cells = array(); $sum = 0; $size = 40 + $n * 8;
				for($i=0; $i < $size; $i++){
					$key = 'c'.$n.'-'.$i;
					$name = $roles[(int)floor(hm_dice($key) * 6)].'-'.($n + 1).sprintf('%02d', $i);
					if(hm_dice('z'.$key) > 0.93){ $cells[] = array('kind' => false, 'name' => $name, 'label' => $name.': parado'); continue; }
					$cpu = (int)round(hm_wave($key, 1, 8 + pow(hm_dice('u'.$key), 3) * 92, $now));
					$sum += $cpu;
					$cells[] = array('kind' => $cpu >= 85 ? 2 : ($cpu >= 60 ? 1 : 0), 'value' => $cpu, 'name' => $name, 'label' => $name.': '.$cpu.'%');
				}
				$reply['srv'.($n + 1)] = array('cells' => $cells, 'note' => 'processador em '.round($sum / $size).'%', 'note_right' => $size.' contêineres');
			}
			break;
	}

	echo json_encode($reply);

?>
