<?php

	// Dados ficticios das telas de cadastro (enderecos das faixas de documentacao RFC 5737/3849)

	header('Content-Type: application/json');
	header('Cache-Control: no-store');

	$console = isset($_REQUEST['console']) ? $_REQUEST['console'] : '';
	$reply = array();

	// parametro inteiro; -1 = nao informado
	function param_int($name){
		return isset($_REQUEST[$name]) && is_numeric($_REQUEST[$name]) ? (int)$_REQUEST[$name] : -1;
	}

	switch($console){

		// gravacao simulada: aceita tudo
		case 'save':
			usleep(400000);
			$reply = array('success' => 1, 'errno' => 0, 'error' => '');
			break;

		// usuarios do sistema
		case 'users':
			$list = array(
				array('admin',   1, 0, 25, 'Conta principal'),
				array('helena',  1, 0, 20, 'Coordenação de redes'),
				array('marcos',  1, 1, 12, 'Suporte de segundo nível'),
				array('beatriz', 1, 1, 10, 'Suporte de primeiro nível'),
				array('otavio',  0, 1,  8, 'Afastado até março'),
				array('painel',  1, 2,  1, 'Conta do painel da recepção'),
				array('auditor', 1, 2,  5, 'Acesso somente leitura')
			);
			foreach($list as $k=>$v)
				$reply[$k+1] = array(
					'id' => $k+1, 'user' => $v[0], 'status' => $v[1], 'umode' => $v[2], 'level' => $v[3], 'comment' => $v[4],
					'allow_edit' => 1, 'allow_delete' => ($k ? 1 : 0), 'allow_passwd' => $v[1]
				);
			break;

		// alunos de uma turma, com filtro remoto por vendedor e situacao
		case 'students':
			$sellers = array(1 => 'helena', 2 => 'marcos', 3 => 'beatriz');
			$names = array('Ana Prado', 'Bruno Teles', 'Carla Nunes', 'Diego Farias', 'Elisa Moura', 'Fábio Rangel',
				'Gisele Pires', 'Heitor Lago', 'Iara Campos', 'Jonas Freire', 'Karen Dutra', 'Leandro Reis', 'Mônica Salles', 'Nilo Braga');
			$status = array(0, 1, 2, 3, 4, 5, 10, 11);
			$fseller = param_int('seller'); $fstatus = param_int('status');
			foreach($names as $k=>$name){
				$sid = 1 + ($k % 3); $st = $status[($k * 3) % 8];
				if($fseller > 0 && $fseller != $sid) continue;
				if($fstatus >= 0 && $fstatus != $st) continue;
				$reply[$k+1] = array(
					'id' => $k+1, 'seller' => $sellers[$sid], 'name' => $name, 'chair' => $k+1,
					'status' => $st, 'created' => 1788264000 + $k * 93600
				);
			}
			break;

		// resumo de equipamentos monitorados, com filtro remoto
		case 'hosts':
			$list = array(
				array('Roteador de borda', '192.0.2.1', 3), array('Switch do núcleo', '192.0.2.2', 3),
				array('Servidor de DNS 1', '198.51.100.53', 2), array('Servidor de DNS 2', '198.51.100.54', 2),
				array('Rádio torre norte', '203.0.113.10', 1), array('Rádio torre sul', '203.0.113.11', 1),
				array('Câmera do pátio', '203.0.113.40', 0), array('Impressora fiscal', '203.0.113.41', 0),
				array('Nobreak da central', '203.0.113.60', 1), array('Servidor de backup', '198.51.100.80', 2)
			);
			$opstatus = array(1, 1, 1, 2, 3, 4, 9, 1, 5, 2);
			$fprio = param_int('priority'); $fop = param_int('opstatus');
			$ftext = isset($_REQUEST['filter']) ? strtolower(trim($_REQUEST['filter'])) : '';
			foreach($list as $k=>$v){
				$op = $opstatus[$k];
				if($fprio > 0 && $fprio != $v[2] + 1) continue;
				if($fop > 0 && $fop != $op) continue;
				if($ftext != '' && strpos(strtolower($v[0].' '.$v[1]), $ftext)===false) continue;
				$off = ($op==4 || $op==5);
				$reply[$k+1] = array(
					'id' => $k+1, 'name' => $v[0], 'target' => $v[1], 'priority' => $v[2],
					'latency' => $off ? '-' : (rand(8,90) / 10 * $op).' ms',
					'jitter' => $off ? '-' : (rand(1,20) / 10).' ms',
					'opstatus' => $op
				);
			}
			break;

		// prefixos com latencia; total de enderecos vai para o titulo da janela
		case 'prefixes':
			$techs = array('helena', 'marcos', 'beatriz');
			$ftech = isset($_REQUEST['tech']) ? $_REQUEST['tech'] : '_all';
			$fstatus = param_int('status');
			for($k=0; $k < 14; $k++){
				$tech = $techs[$k % 3]; $st = ($k % 5)==3 ? 0 : 1;
				if($ftech != '_all' && $ftech != $tech) continue;
				if($fstatus >= 0 && $fstatus != $st) continue;
				$nets = array('192.0.2.', '198.51.100.', '203.0.113.');
				$len = 28 - ($k % 3);
				$reply[$k+1] = array(
					'id' => 100 + $k, 'admstatus' => $st, 'prefix4' => $nets[$k % 3].(($k * 16) % 256).'/'.$len,
					'ipv4_count' => pow(2, 32 - $len), 'server' => 'Servidor NAT '.(1 + $k % 4), 'tech' => $tech,
					'ulatency' => 9000 + (($k * 23457) % 230000)
				);
			}
			break;

		// registro de conexoes: o filtro e' aplicado no navegador
		case 'acct':
			for($k=0; $k < 24; $k++){
				$reply[$k+1] = array(
					'id' => $k+1, 'tslog' => 1798300800 + $k * 1740, 'status' => ($k % 4)==3 ? 0 : 1,
					'user' => 'cliente'.(100 + $k % 7),
					'srcaddr' => '100.64.'.($k % 3).'.'.(10 + $k * 3), 'pubaddr' => '203.0.113.'.(20 + $k % 5),
					'portbegin' => 1024 + ($k % 12) * 2000, 'portend' => 1024 + ($k % 12) * 2000 + 1999
				);
			}
			break;

		// recursos da placa: padrao da partida x estado atual
		case 'resources':
			$list = array(
				'rx-checksumming' => array('on', 'on'), 'tx-checksumming' => array('on', 'on'), 'scatter-gather' => array('on', 'off'),
				'tcp-segmentation-offload' => array('on', 'off'), 'generic-segmentation-offload' => array('on', 'on'),
				'generic-receive-offload' => array('on', 'off'), 'large-receive-offload' => array('off-fixed', 'off-fixed'),
				'rx-vlan-offload' => array('on-fixed', 'on-fixed'), 'tx-vlan-offload' => array('on', 'on'),
				'ntuple-filters' => array('not-set', 'off'), 'receive-hashing' => array('on', 'on'), 'highdma' => array('on-fixed', 'on-fixed')
			);
			foreach($list as $k=>$v) $reply[$k] = array('attr' => $k, 'startup' => $v[0], 'running' => $v[1]);
			break;

		// interfaces de rede para o mestre-detalhe
		case 'nics':
			$list = array(
				array('eth0', 1, 'Internet', '192.0.2.10 / 255.255.255.0'), array('eth1', 1, 'Rede interna', '198.51.100.1 / 255.255.255.0'),
				array('eth2', 0, 'Reserva', '-'), array('eth3', 2, 'Sem cabo', '-')
			);
			foreach($list as $k=>$v)
				$reply[$k+1] = array(
					'id' => $k+1, 'dev' => $v[0], 'hwstatus' => $v[1], 'comment' => $v[2], 'ip' => $v[3],
					'mac' => '00:00:5e:00:53:'.sprintf('%02x', 16 + $k), 'model' => 'Adaptador Gigabit de demonstração',
					'speed' => $v[1]==1 ? '1000 Mb/s, full duplex' : '-',
					'rx' => $v[1]==1 ? 98199032 + rand(0,900000) : 0, 'tx' => $v[1]==1 ? 187159293 + rand(0,900000) : 0
				);
			break;

		// listas de acesso (pai)
		case 'acls':
			$list = array(1 => 'Rede interna', 2 => 'Clientes', 3 => 'Bloqueados');
			foreach($list as $k=>$v) $reply[$k] = array('id' => $k, 'name' => $v, 'rules' => 5 - $k);
			break;

		// regras da lista de acesso (filho)
		case 'acl_rules':
			$acl = param_int('acl_id');
			if($acl < 1) break;
			for($k=1; $k <= 5 - $acl; $k++)
				$reply[$k] = array(
					'id' => $k * 10, 'action' => ($acl==3 ? 2 : ($k % 3 ? 1 : 0)), 'prefix' => '203.0.113.'.(($acl * 64 + $k * 8) % 256).'/29',
					'status' => $k==2 ? 0 : 1, 'comment' => 'Regra '.$k.' da lista '.$acl
				);
			break;
	}

	echo json_encode($reply);
