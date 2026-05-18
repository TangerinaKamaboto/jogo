const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.solid,
		C3.Behaviors.Sin,
		C3.Plugins.Text,
		C3.Plugins.Camera3D,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Cnds.CompareVar
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{Sprite: 0},
	{void: 0},
	{Sólido: 0},
	{plataformaFixa: 0},
	{plataformaFixa2: 0},
	{Senóide: 0},
	{Plataforma_movel: 0},
	{parabens: 0},
	{perdeu: 0},
	{inimigo: 0},
	{item: 0},
	{Câmera3D: 0},
	{pontos: 0},
	{contagemdepontos: 0}
];

self.InstanceType = {
	Sprite: class extends self.ISpriteInstance {},
	void: class extends self.ISpriteInstance {},
	plataformaFixa: class extends self.ISpriteInstance {},
	plataformaFixa2: class extends self.ISpriteInstance {},
	Plataforma_movel: class extends self.ISpriteInstance {},
	parabens: class extends self.ITextInstance {},
	perdeu: class extends self.ITextInstance {},
	inimigo: class extends self.ISpriteInstance {},
	item: class extends self.ISpriteInstance {},
	Câmera3D: class extends self.IInstance {},
	pontos: class extends self.ITextInstance {}
}