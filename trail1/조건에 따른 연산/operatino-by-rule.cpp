#include <bits/stdc++.h>
using namespace std;

int main() {
    int N;
    cin >> N;
    int cnt = 0;
    while(N < 1000){
        cnt++;
        if(N % 2 == 0){
            N *= 3;
            N++;
        }else{
            N *= 2;
            N += 2;
        }
    }
    cout << cnt;
    return 0;
}