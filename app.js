const app = Vue.createApp({
    data() {
        return {
            playerHealth: 100,
            monsterHealth: 100,
            roundNumeber: 1,
            lastUserSpecialAttackRound: 0,
            lastMonsterSpecialAttackRound: 0,
            winner: null,
            turnLog: {
                userMove: '',
                userAmount: 0,
                monsterMove: '',
                monsterAmount: 0
            },
            battleLog: []
        };
    },
    computed: {
        userHealthStyle() {
            return { width: this.playerHealth + '%' };
        },
        monsterHealthStyle() {
            return { width: this.monsterHealth + '%' };
        },
        isSpecialAttackDisable() {
            return this.roundNumeber - this.lastUserSpecialAttackRound < 4;
        }
    },
    watch: {
        playerHealth(value) {
            if (value <= 0) {
                this.gameOver('MONSTER');
            }
        },
        monsterHealth(value) {
            if (value <= 0) {
                this.gameOver('PLAYER');
            }
        }
    },
    methods: {
        getRandomValue(min, max) {
            return Math.floor(Math.random() * (max - min)) + min;
        },
        userMove(moveType) {
            switch (moveType) {
                case 'ATTACK':
                    this.userAttack();
                    break;
                case 'SPECIAL ATTACK':
                    if (this.roundNumeber - this.lastUserSpecialAttackRound >= 3) {
                        this.userSpecialAttack();
                    }
                    break;
                case 'HEAL':
                    this.userHeal();
                    break;
                case 'SURREND':
                    this.userSurrend();
                    break;
            }

            this.monsterMove();
        },
        userAttack() {
            console.log("User attacks!");
            const attackDmg = this.getRandomValue(5, 12);
            this.monsterHealth -= attackDmg;

            this.turnLog.userMove = 'ATTACK';
            this.turnLog.userAmount = attackDmg;
        },
        userSpecialAttack() {
            console.log("User performs a special attack!");
            const specialAttackDmg = this.getRandomValue(10, 25);
            this.monsterHealth -= specialAttackDmg;;

            this.lastUserSpecialAttackRound = this.roundNumeber;


            this.turnLog.userMove = 'SPECIAL ATTACK';
            this.turnLog.userAmount = specialAttackDmg;
        },
        userHeal() {
            console.log("User heals!");
            const healValue = this.getRandomValue(8, 15)
            this.playerHealth += healValue;
            if (this.playerHealth > 100) {
                this.playerHealth = 100;
            }

            this.turnLog.userMove = 'HEAL';
            this.turnLog.userAmount = healValue;
        },
        userSurrend() {
            console.log("User surrenders!");
            this.playerHealth = 0;
            this.turnLog.userMove = 'ATTACK';
            this.turnLog.userAmount = 0
        },
        monsterMove() {
            const monsterMoveSet = [
                'ATTACK',
                'SPECIAL ATTACK',
                'HEAL',
                'SKIP'
            ];
            let move = this.getRandomValue(0, 4);

            console.log('move', move);

            if (move === 1 && this.roundNumeber - this.lastMonsterSpecialAttackRound < 4) {
                move = 3;
            }

            const moveSelected = monsterMoveSet[move];

            console.log('moveSelected', moveSelected);

            switch (moveSelected) {
                case 'ATTACK':
                    this.monsterAttack();
                    break;
                case 'SPECIAL ATTACK':
                    this.monsterSpecialAttack();
                    break;
                case 'HEAL':
                    this.monsterHeal();
                    break;
                case 'SKIP':
                    this.monsterSkip();
                    break;
            }
            this.endTurn();
        },
        monsterAttack() {
            console.log("Monster attacks!");
            const attackDmg = this.getRandomValue(8, 15);
            this.playerHealth -= attackDmg;

            this.turnLog.monsterMove = 'ATTACK';
            this.turnLog.monsterAmount = attackDmg;
            this.roundNumeber++;
        },
        monsterSpecialAttack() {
            console.log("Monster performs a special attack!");

            const specialAttackDmg = this.getRandomValue(15, 30);
            this.playerHealth -= specialAttackDmg;
            this.lastMonsterSpecialAttackRound = this.roundNumeber;

            this.turnLog.monsterMove = 'SPECIAL ATTACK';
            this.turnLog.monsterAmount = specialAttackDmg;
            this.roundNumeber++;
        },
        monsterHeal() {
            console.log("Monster heals!");
            const healValue = this.getRandomValue(10, 20)
            this.monsterHealth += healValue;
            if (this.monsterHealth > 100) {
                this.monsterHealth = 100;
            }

            this.turnLog.monsterMove = 'HEAL';
            this.turnLog.monsterAmount = healValue;
            this.roundNumeber++;
        },
        monsterSkip() {
            this.turnLog.monsterMove = 'SKIP';
            this.turnLog.monsterAmount = 0;
        },


        endTurn() {
            this.roundNumeber++;
            this.battleLog.push({... this.turnLog});

            this.turnLog.userMove = '';
            this.turnLog.userAmount = 0;
            this.turnLog.monsterMove = '';
            this.turnLog.monsterAmount = 0;
        },
        resetGame() {
            this.playerHealth = 100;
            this.monsterHealth = 100;
            this.winner = null;
            this.roundNumeber = 1;
            this.lastUserSpecialAttackRound = 0;
            this.lastMonsterSpecialAttackRound = 0;
            this.battleLog = [];
        },
        gameOver(winner) {
            this.winner = winner;
        }
    }
});

app.mount('#game');