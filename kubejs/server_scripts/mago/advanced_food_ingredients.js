
/**
 * Mago - Advanced Food Ingredients
 * Minecraft 1.21.1 / NeoForge / KubeJS
 *
 * 고급요리 전용 조리 중간재 9종
 *
 * Extra Delight       : Mixing Bowl / Oven
 * Kaleidoscope Cookery : Wok
 * Cultural Delights   : Vat
 */

ServerEvents.recipes(event => {

  const MA = 'magoaddon:'
  const ED = 'extradelight:'
  const FD = 'farmersdelight:'
  const KC = 'kaleidoscope_cookery:'
  const CD = 'culturaldelights:'
  const KT = 'kaleidoscope_tavern:'
  const MC = 'minecraft:'

  // ==========================================
  // 공통 Ingredient / ItemStack 헬퍼
  // ==========================================

  function item(id) {
    return {
      item: id
    }
  }

  function tag(id) {
    return {
      tag: id
    }
  }

  function stack(id, count) {
    return {
      id: id,
      count: count
    }
  }

  function anyOf(ingredients) {
    return {
      type: 'neoforge:compound',
      children: ingredients
    }
  }

  // ==========================================
  // 공용 식재료
  // ==========================================

  // Farmer's Delight / Kaleidoscope Cookery
  // 두 종류의 밀 반죽 허용

  const WHEAT_DOUGH = anyOf([
    item(FD + 'wheat_dough'),
    item(KC + 'raw_dough')
  ])

  // Extra Delight / Kaleidoscope Cookery
  // 두 종류의 밀가루 허용

  const WHEAT_FLOUR = anyOf([
    item(ED + 'flour'),
    item(KC + 'flour')
  ])

  const MUSHROOM = anyOf([
    item(MC + 'brown_mushroom'),
    item(MC + 'red_mushroom')
  ])

  const EGG = item(MC + 'egg')

  const SUGAR = item(MC + 'sugar')

  const CREAM = item(ED + 'whipped_cream')

  const BUTTER = item(ED + 'butter')

  const SALT = tag('c:dusts/salt')

  const VINEGAR = tag('c:vinegar')

  const SOY_SAUCE = tag('c:condiments/soy_sauce')

  const ONION = tag('c:crops/onion')

  const NUTS = tag('c:nuts')

  // ==========================================
  // 주류
  // ==========================================

  const SAKE = item(
    'kaleidoscope_world_liquor:dassai'
  )

  const WHITE_WINE = item(
    KT + 'sauvignon_blanc_dry_white'
  )

  const BRANDY = item(
    KT + 'brandy'
  )

  // ==========================================
  // 1. Extra Delight - Mixing Bowl
  // ==========================================

  function mixing(
    name,
    ingredients,
    utensil,
    stirs
  ) {

    event.custom({

      type: ED + 'mixing_bowl',

      ingredients: ingredients,

      fluids: [],

      container: stack(MC + 'bowl', 1),

      utensil: utensil,

      stirs: stirs,

      result: stack(MA + name, 1)

    }).id(
      'mago:advanced_food/mixing/' + name
    )
  }

  // ------------------------------------------
  // 1-1. 코카트리스 계란물
  // Cockatrice Egg Wash
  // ------------------------------------------

  mixing(

    'cockatrice_egg_wash',

    [
      item('iceandfire:rotten_egg'),
      item(MC + 'kelp'),
      SOY_SAUCE,
      VINEGAR,
      SALT,
      SAKE
    ],

    tag('c:spoons'),

    12
  )

  // ------------------------------------------
  // 1-2. 테르미도르 소스
  // Thermidor Sauce
  // ------------------------------------------

  mixing(

    'thermidor_sauce',

    [
      EGG,
      EGG,
      CREAM,
      WHITE_WINE
    ],

    tag('c:spoons'),

    12
  )

  // ------------------------------------------
  // 1-3. 서리 크림
  // Frost Cream
  // ------------------------------------------

  mixing(

    'frost_cream',

    [
      CREAM,
      SUGAR,
      SUGAR,
      item(MA + 'yuki_onna_frost_crystal')
    ],

    item(ED + 'whisk'),

    12
  )

  // ==========================================
  // 2. Extra Delight - Oven
  // ==========================================

  function oven(
    name,
    ingredients,
    bakeware,
    cookingtime
  ) {

    event.custom({

      type: ED + 'oven',

      ingredients: ingredients,

      container: stack(bakeware, 1),

      consumeContainer: false,

      cookingtime: cookingtime,

      experience: 0.5,

      result: stack(MA + name, 1)

    }).id(
      'mago:advanced_food/oven/' + name
    )
  }

  // ------------------------------------------
  // 2-1. 페이스트리 시트
  // Pastry Sheet
  //
  // Sheet Tray
  // ------------------------------------------

  oven(

    'pastry_sheet',

    [
      WHEAT_DOUGH,
      BUTTER
    ],

    ED + 'sheet',

    400
  )

  // ------------------------------------------
  // 2-2. 슈
  // Choux
  //
  // Muffin Tin
  // ------------------------------------------

  oven(

    'choux',

    [
      WHEAT_DOUGH,
      CREAM
    ],

    ED + 'muffin_tin',

    400
  )

  // ------------------------------------------
  // 2-3. 롤케이크 시트
  // Roll Cake Sheet
  //
  // Baking Tray
  // ------------------------------------------

  oven(

    'roll_cake_sheet',

    [
      WHEAT_DOUGH
    ],

    ED + 'tray',

    400
  )

  // ------------------------------------------
  // 2-4. 조콩드 시트
  // Joconde Sheet
  //
  // Baking Tray
  // ------------------------------------------

  oven(

    'joconde_sheet',

    [
      EGG,
      EGG,
      NUTS,
      SUGAR,
      SUGAR,
      WHEAT_FLOUR
    ],

    ED + 'tray',

    600
  )

  // ==========================================
  // 3. Kaleidoscope Cookery - Wok
  // ==========================================

  // ------------------------------------------
  // 3-1. 뒥셀
  // Duxelles
  // ------------------------------------------

  event.custom({

    type: KC + 'pot',

    ingredients: [
      MUSHROOM,
      MUSHROOM,
      MUSHROOM,
      ONION,
      ONION,
      BUTTER
    ],

    carrier: item(MC + 'bowl'),

    result: stack(MA + 'duxelles', 1)

  }).id(
    'mago:advanced_food/wok/duxelles'
  )

  // ==========================================
  // 4. Cultural Delights - Vat
  // ==========================================

  // ------------------------------------------
  // 4-1. 브랜디 숙성 스팀팔리아 고기
  // Brandy-Aged Stymphalian Meat
  // ------------------------------------------

  event.custom({

    type: CD + 'aging',

    cooktime: 600,

    ingredients: [
      item(MA + 'stymphalian_meat'),
      BRANDY
    ],

    result: stack(
      MA + 'stymphalian_meat_brandy_aged',
      1
    )

  }).id(
    'mago:advanced_food/vat/stymphalian_meat_brandy_aged'
  )

})
