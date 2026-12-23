---
titulo: "PyTorch"
descricao: "Tensores, treino, avaliação e transfer learning."
icone: pytorch
---

## Tensores

### Operações

```python
~ import torch, torch.nn as nn
~ dev = "cuda" if torch.cuda.is_available() else "cpu"   # Usa a GPU se houver
~ x = torch.randn(32, 10).to(dev) # Aleatório, no dispositivo
~ x.shape, x.dtype, x.device      # O que conferir quando dá erro
~ x.view(32, -1)                  # Muda o formato (-1 calcula o resto)
~ x.detach().cpu().numpy()        # Para NumPy
```

## Treino

### Modelo e laço

```python
import torch, torch.nn as nn
from torch.utils.data import DataLoader

model = nn.Sequential(nn.Linear(10, 32), nn.ReLU(), nn.Linear(32, 1)).to(dev)
opt = torch.optim.AdamW(model.parameters(), lr=1e-3)
loss_fn = nn.BCEWithLogitsLoss()

model.train()
for x, y in DataLoader(dataset, batch_size=32, shuffle=True):
    x, y = x.to(dev), y.to(dev)
    opt.zero_grad()
    loss = loss_fn(model(x), y)
    loss.backward()
    opt.step()
```

### Avaliar

```python
model.eval()                 # desliga dropout e afins
with torch.no_grad():
    prob = torch.sigmoid(model(x))
```

### Salvar e carregar

```python
~ torch.save(model.state_dict(), "modelo.pt")   # Salva os pesos
~ model.load_state_dict(torch.load("modelo.pt", map_location=dev, weights_only=True))   # Carrega os pesos
```

### Transfer learning

```python
import torch.nn as nn
from torchvision.models import ResNet18_Weights, resnet18

m = resnet18(weights=ResNet18_Weights.DEFAULT)
for p in m.parameters():
    p.requires_grad = False
m.fc = nn.Linear(m.fc.in_features, n_classes)   # só esta camada treina
```
