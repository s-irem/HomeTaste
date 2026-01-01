
        // Sepete Ekle Butonu İşlevi
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const itemName = this.getAttribute('data-item');
                alert(itemName + ' sepetinize başarıyla eklendi!');
            });
        });

        // Malzeme ve Alerjen Listesi Modalını Yükleme İşlevi (Revize Edildi)
        const ingredientModal = document.getElementById('ingredientModal');
        ingredientModal.addEventListener('show.bs.modal', event => {
            const button = event.relatedTarget;
            const itemName = button.getAttribute('data-item-name');
            const ingredientsString = button.getAttribute('data-ingredients');
            const allergensString = button.getAttribute('data-allergens'); // Yeni alerjen verisi

            const modalTitle = ingredientModal.querySelector('.modal-title');
            const ingredientListContent = document.getElementById('ingredientListContent');
            const allergenInfoContent = document.getElementById('allergenInfoContent');
            
            modalTitle.textContent = `${itemName} - İçerik Detayı`;
            ingredientListContent.innerHTML = ''; 
            allergenInfoContent.innerHTML = '';

            // --- Malzemeler Listesini Yükleme ---
            if (ingredientsString) {
                const ingredients = ingredientsString.split(',').map(item => item.trim());
                ingredients.forEach(ingredient => {
                    const li = document.createElement('li');
                    li.textContent = ingredient.charAt(0).toUpperCase() + ingredient.slice(1);
                    ingredientListContent.appendChild(li);
                });
            } else {
                ingredientListContent.innerHTML = '<p class="text-muted small">Malzeme listesi mevcut değil.</p>';
            }

            // --- Alerjen Bilgisini Yükleme (1. İstek) ---
            if (allergensString && allergensString != 'Yok') {
                const allergens = allergensString.split(',').map(item => item.trim());
                allergens.forEach(allergen => {
                    // Alerjenleri turuncu, belirgin bir badge (etiket) ile göster
                    const badge = document.createElement('span');
                    badge.className = 'badge bg-warning text-dark me-2 mb-1';
                    badge.textContent = allergen;
                    allergenInfoContent.appendChild(badge);
                });
            } else {
                 allergenInfoContent.innerHTML = '<span class="badge bg-success">Alerjen İçermez (Gıda Kontrolü Yapınız)</span>';
            }
        });
