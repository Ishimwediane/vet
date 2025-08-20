# andasy.hcl app configuration file generated for veteritechbackend on Friday, 08-Aug-25 10:57:53 EET
#
# See https://github.com/quarksgroup/andasy-cli for information about how to use this file.

app_name = "veteritechbackend"

app {

  env = {
    DB_URL="postgres://postgres:299369e24e6af0aef25f@veteritechdb.internal:5432/veteritechdb?sslmode=disable"
    JWT_SECRET="98200hy"

EMAIL_USER="ishimwediane400@gmail.com"
EMAIL_PASS="kzbd ykdc egjn htgt"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"

CLOUDINARY_NAME="dfe7ue90j"
CLOUDINARY_API_KEY="623865115459183"
CLOUDINARY_API_SECRET="MPsMGN6Fc97CXafJSwrOg_Dwvj0"
GOOGLE_CLIENT_ID="959323723365-b1vpj3qmcveegln2i8s9hibpi66c2h1g.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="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"


 GOOGLE_CALLBACK_URL="https://veteritech.onrender.com/auth/google/callback"

SESSION_SECRET="9ae5a721a13a22fa4250cb72794a47ce2917a64a93d0ea4d8963c10b701e74c1"
GEMINI_API_KEY="AIzaSyA4lkOT7MBPdmZQYkXyEwvvleB12QaAj9Y"
 }

  port = 5000

  compute {
    cpu      = 1
    memory   = 256
    cpu_kind = "shared"
  }

  process {
    name = "veteritechbackend"
  }

}
