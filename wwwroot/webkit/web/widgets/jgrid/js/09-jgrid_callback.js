

	// Registrar funcoes de callback
	cm_register_object_callback('jgrid', jgrid_component_get);
	cm_register_reply_callback('jgrid', jgrid_reply);
	cm_register_clean_callback('jgrid', jgrid_clean);
	cm_register_cleanup_callback('jgrid', jgrid_cleanup);

