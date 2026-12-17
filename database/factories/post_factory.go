package factories

import (
	"github.com/samehelhawary/golara-framework/database/strata/factory"

	models "blog/app/models"
)

// PostFactory makes models.Post models.
var PostFactory = factory.New(func(f *factory.F) *models.Post {
	return &models.Post{Title: f.Sentence(6), Body: f.Paragraph(3, 4, 12, "\n\n")}
})
